import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type, Codec } from 'typebox'
import {
  ParametricIAMRoleArnSchema,
  ParametricReleaseLabelSchema,
  ParametricConfigurationOverridesSchema,
  JobDriverSchema,
  TemplateParameterConfigurationMapSchema,
  TagMapSchema,
  StringEmpty256Schema,
} from '../components'

export const jobtemplatesHandler = new Hono()
  .get(
    '/jobtemplates',
    tbValidator(
      'query',
      Type.Object({
        createdAfter: Type.Optional(Type.String({ format: 'date-time' })),
        createdBefore: Type.Optional(Type.String({ format: 'date-time' })),
        maxResults: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        nextToken: Type.Optional(
          Type.String({ pattern: '.*\\S.*', minLength: 1, maxLength: 1024 }),
        ),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'x-amz-content-sha256': Type.Optional(Type.String()),
        'x-amz-date': Type.Optional(Type.String()),
        'x-amz-algorithm': Type.Optional(Type.String()),
        'x-amz-credential': Type.Optional(Type.String()),
        'x-amz-security-token': Type.Optional(Type.String()),
        'x-amz-signature': Type.Optional(Type.String()),
        'x-amz-signedheaders': Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/jobtemplates',
    tbValidator(
      'header',
      Type.Object({
        'x-amz-content-sha256': Type.Optional(Type.String()),
        'x-amz-date': Type.Optional(Type.String()),
        'x-amz-algorithm': Type.Optional(Type.String()),
        'x-amz-credential': Type.Optional(Type.String()),
        'x-amz-security-token': Type.Optional(Type.String()),
        'x-amz-signature': Type.Optional(Type.String()),
        'x-amz-signedheaders': Type.Optional(Type.String()),
      }),
    ),
    tbValidator(
      'json',
      Type.Object({
        name: Type.String({
          pattern: '[\\.\\-_/#A-Za-z0-9]+',
          minLength: 1,
          maxLength: 64,
          description: 'The specified name of the job template.',
        }),
        clientToken: Type.String({
          pattern: '.*\\S.*',
          minLength: 1,
          maxLength: 64,
          description: 'The client token of the job template.',
        }),
        jobTemplateData: Type.Object(
          {
            executionRoleArn: Type.Optional(
              Type.Intersect([
                ParametricIAMRoleArnSchema,
                Type.Any({ description: 'The execution role ARN of the job run.' }),
              ]),
            ),
            releaseLabel: Type.Optional(
              Type.Intersect([
                ParametricReleaseLabelSchema,
                Type.Any({ description: ' The release version of Amazon EMR.' }),
              ]),
            ),
            configurationOverrides: Type.Optional(
              Type.Intersect([
                ParametricConfigurationOverridesSchema,
                Type.Any({
                  description:
                    ' The configuration settings that are used to override defaults configuration.',
                }),
              ]),
            ),
            jobDriver: Type.Optional(JobDriverSchema),
            parameterConfiguration: Type.Optional(
              Type.Intersect([
                TemplateParameterConfigurationMapSchema,
                Type.Any({
                  description: 'The configuration of parameters existing in the job template.',
                }),
              ]),
            ),
            jobTags: Type.Optional(
              Type.Intersect([
                TagMapSchema,
                Type.Any({
                  description: 'The tags assigned to jobs started using the job template.',
                }),
              ]),
            ),
          },
          {
            description:
              'The values of StartJobRun API requests used in job runs started using the job template.',
          },
        ),
        tags: Type.Optional(
          Type.Record(Type.String(), StringEmpty256Schema, {
            minProperties: 0,
            maxProperties: 50,
            description: 'The tags that are associated with the job template.',
          }),
        ),
        kmsKeyArn: Type.Optional(
          Type.String({
            pattern:
              '^(arn:(aws[a-zA-Z0-9-]*):kms:([a-zA-Z0-9]+-?)+:(\\d{12})?:key\\/[(0-9a-zA-Z)-?]+|\\$\\{[a-zA-Z]\\w*\\})$',
            minLength: 3,
            maxLength: 2048,
            description: 'The KMS key ARN used to encrypt the job template.',
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/jobtemplates/:templateId',
    tbValidator(
      'param',
      Type.Object({
        templateId: Type.String({ pattern: '[0-9a-z]+', minLength: 1, maxLength: 64 }),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'x-amz-content-sha256': Type.Optional(Type.String()),
        'x-amz-date': Type.Optional(Type.String()),
        'x-amz-algorithm': Type.Optional(Type.String()),
        'x-amz-credential': Type.Optional(Type.String()),
        'x-amz-security-token': Type.Optional(Type.String()),
        'x-amz-signature': Type.Optional(Type.String()),
        'x-amz-signedheaders': Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/jobtemplates/:templateId',
    tbValidator(
      'param',
      Type.Object({
        templateId: Type.String({ pattern: '[0-9a-z]+', minLength: 1, maxLength: 64 }),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'x-amz-content-sha256': Type.Optional(Type.String()),
        'x-amz-date': Type.Optional(Type.String()),
        'x-amz-algorithm': Type.Optional(Type.String()),
        'x-amz-credential': Type.Optional(Type.String()),
        'x-amz-security-token': Type.Optional(Type.String()),
        'x-amz-signature': Type.Optional(Type.String()),
        'x-amz-signedheaders': Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
