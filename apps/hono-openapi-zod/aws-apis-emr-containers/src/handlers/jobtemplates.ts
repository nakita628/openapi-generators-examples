import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import {
  ValidationExceptionSchema,
  InternalServerExceptionSchema,
  CreateJobTemplateResponseSchema,
  ParametricIAMRoleArnSchema,
  ParametricReleaseLabelSchema,
  ParametricConfigurationOverridesSchema,
  JobDriverSchema,
  TemplateParameterConfigurationMapSchema,
  TagMapSchema,
  StringEmpty256Schema,
  ResourceNotFoundExceptionSchema,
  DeleteJobTemplateResponseSchema,
  DescribeJobTemplateResponseSchema,
  ListJobTemplatesResponseSchema,
} from '../components'

export const jobtemplatesHandler = new Hono()
  .get(
    '/jobtemplates',
    describeRoute({
      operationId: 'ListJobTemplates',
      description:
        'Lists job templates based on a set of parameters. Job template stores values of StartJobRun API request in a template and can be used to start a job run. Job template allows two use cases: avoid repeating recurring StartJobRun API request values, enforcing certain values in StartJobRun API request.',
      responses: {
        '200': {
          description: 'Success',
          content: { 'application/json': { schema: resolver(ListJobTemplatesResponseSchema) } },
        },
        '480': {
          description: 'ValidationException',
          content: { 'application/json': { schema: resolver(ValidationExceptionSchema) } },
        },
        '481': {
          description: 'InternalServerException',
          content: { 'application/json': { schema: resolver(InternalServerExceptionSchema) } },
        },
      },
    }),
    validator(
      'query',
      z.object({
        createdAfter: z.iso.datetime({ offset: true }).exactOptional(),
        createdBefore: z.iso.datetime({ offset: true }).exactOptional(),
        maxResults: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        nextToken: z
          .string()
          .regex(/.*\S.*/)
          .min(1)
          .max(1024)
          .exactOptional(),
      }),
    ),
    validator(
      'header',
      z.object({
        'x-amz-content-sha256': z.string().exactOptional(),
        'x-amz-date': z.string().exactOptional(),
        'x-amz-algorithm': z.string().exactOptional(),
        'x-amz-credential': z.string().exactOptional(),
        'x-amz-security-token': z.string().exactOptional(),
        'x-amz-signature': z.string().exactOptional(),
        'x-amz-signedheaders': z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/jobtemplates',
    describeRoute({
      operationId: 'CreateJobTemplate',
      description:
        'Creates a job template. Job template stores values of StartJobRun API request in a template and can be used to start a job run. Job template allows two use cases: avoid repeating recurring StartJobRun API request values, enforcing certain values in StartJobRun API request.',
      responses: {
        '200': {
          description: 'Success',
          content: { 'application/json': { schema: resolver(CreateJobTemplateResponseSchema) } },
        },
        '480': {
          description: 'ValidationException',
          content: { 'application/json': { schema: resolver(ValidationExceptionSchema) } },
        },
        '481': {
          description: 'ResourceNotFoundException',
          content: { 'application/json': { schema: resolver(ResourceNotFoundExceptionSchema) } },
        },
        '482': {
          description: 'InternalServerException',
          content: { 'application/json': { schema: resolver(InternalServerExceptionSchema) } },
        },
      },
    }),
    validator(
      'header',
      z.object({
        'x-amz-content-sha256': z.string().exactOptional(),
        'x-amz-date': z.string().exactOptional(),
        'x-amz-algorithm': z.string().exactOptional(),
        'x-amz-credential': z.string().exactOptional(),
        'x-amz-security-token': z.string().exactOptional(),
        'x-amz-signature': z.string().exactOptional(),
        'x-amz-signedheaders': z.string().exactOptional(),
      }),
    ),
    validator(
      'json',
      z.object({
        name: z
          .string()
          .regex(/[\.\-_\/#A-Za-z0-9]+/)
          .min(1)
          .max(64)
          .meta({ description: 'The specified name of the job template.' }),
        clientToken: z
          .string()
          .regex(/.*\S.*/)
          .min(1)
          .max(64)
          .meta({ description: 'The client token of the job template.' }),
        jobTemplateData: z
          .object({
            executionRoleArn: z
              .intersection(
                ParametricIAMRoleArnSchema,
                z.any().meta({ description: 'The execution role ARN of the job run.' }),
              )
              .exactOptional(),
            releaseLabel: z
              .intersection(
                ParametricReleaseLabelSchema,
                z.any().meta({ description: ' The release version of Amazon EMR.' }),
              )
              .exactOptional(),
            configurationOverrides: z
              .intersection(
                ParametricConfigurationOverridesSchema,
                z
                  .any()
                  .meta({
                    description:
                      ' The configuration settings that are used to override defaults configuration.',
                  }),
              )
              .exactOptional(),
            jobDriver: JobDriverSchema.exactOptional(),
            parameterConfiguration: z
              .intersection(
                TemplateParameterConfigurationMapSchema,
                z
                  .any()
                  .meta({
                    description: 'The configuration of parameters existing in the job template.',
                  }),
              )
              .exactOptional(),
            jobTags: z
              .intersection(
                TagMapSchema,
                z
                  .any()
                  .meta({
                    description: 'The tags assigned to jobs started using the job template.',
                  }),
              )
              .exactOptional(),
          })
          .meta({
            description:
              'The values of StartJobRun API requests used in job runs started using the job template.',
          }),
        tags: z
          .record(z.string(), StringEmpty256Schema)
          .meta({ description: 'The tags that are associated with the job template.' })
          .exactOptional(),
        kmsKeyArn: z
          .string()
          .regex(
            /^(arn:(aws[a-zA-Z0-9-]*):kms:([a-zA-Z0-9]+-?)+:(\d{12})?:key\/[(0-9a-zA-Z)-?]+|\$\{[a-zA-Z]\w*\})$/,
          )
          .min(3)
          .max(2048)
          .meta({ description: 'The KMS key ARN used to encrypt the job template.' })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/jobtemplates/:templateId',
    describeRoute({
      operationId: 'DescribeJobTemplate',
      description:
        'Displays detailed information about a specified job template. Job template stores values of StartJobRun API request in a template and can be used to start a job run. Job template allows two use cases: avoid repeating recurring StartJobRun API request values, enforcing certain values in StartJobRun API request.',
      responses: {
        '200': {
          description: 'Success',
          content: { 'application/json': { schema: resolver(DescribeJobTemplateResponseSchema) } },
        },
        '480': {
          description: 'ValidationException',
          content: { 'application/json': { schema: resolver(ValidationExceptionSchema) } },
        },
        '481': {
          description: 'ResourceNotFoundException',
          content: { 'application/json': { schema: resolver(ResourceNotFoundExceptionSchema) } },
        },
        '482': {
          description: 'InternalServerException',
          content: { 'application/json': { schema: resolver(InternalServerExceptionSchema) } },
        },
      },
    }),
    validator(
      'param',
      z.object({
        templateId: z
          .string()
          .regex(/[0-9a-z]+/)
          .min(1)
          .max(64),
      }),
    ),
    validator(
      'header',
      z.object({
        'x-amz-content-sha256': z.string().exactOptional(),
        'x-amz-date': z.string().exactOptional(),
        'x-amz-algorithm': z.string().exactOptional(),
        'x-amz-credential': z.string().exactOptional(),
        'x-amz-security-token': z.string().exactOptional(),
        'x-amz-signature': z.string().exactOptional(),
        'x-amz-signedheaders': z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/jobtemplates/:templateId',
    describeRoute({
      operationId: 'DeleteJobTemplate',
      description:
        'Deletes a job template. Job template stores values of StartJobRun API request in a template and can be used to start a job run. Job template allows two use cases: avoid repeating recurring StartJobRun API request values, enforcing certain values in StartJobRun API request.',
      responses: {
        '200': {
          description: 'Success',
          content: { 'application/json': { schema: resolver(DeleteJobTemplateResponseSchema) } },
        },
        '480': {
          description: 'ValidationException',
          content: { 'application/json': { schema: resolver(ValidationExceptionSchema) } },
        },
        '481': {
          description: 'InternalServerException',
          content: { 'application/json': { schema: resolver(InternalServerExceptionSchema) } },
        },
      },
    }),
    validator(
      'param',
      z.object({
        templateId: z
          .string()
          .regex(/[0-9a-z]+/)
          .min(1)
          .max(64),
      }),
    ),
    validator(
      'header',
      z.object({
        'x-amz-content-sha256': z.string().exactOptional(),
        'x-amz-date': z.string().exactOptional(),
        'x-amz-algorithm': z.string().exactOptional(),
        'x-amz-credential': z.string().exactOptional(),
        'x-amz-security-token': z.string().exactOptional(),
        'x-amz-signature': z.string().exactOptional(),
        'x-amz-signedheaders': z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
