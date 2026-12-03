import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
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
    sValidator(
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
    sValidator(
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
    sValidator(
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
    sValidator(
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
    sValidator(
      'param',
      z.object({
        templateId: z
          .string()
          .regex(/[0-9a-z]+/)
          .min(1)
          .max(64),
      }),
    ),
    sValidator(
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
    sValidator(
      'param',
      z.object({
        templateId: z
          .string()
          .regex(/[0-9a-z]+/)
          .min(1)
          .max(64),
      }),
    ),
    sValidator(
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
