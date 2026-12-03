import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import {
  NonBlankStringSchema,
  ObjectSchema,
  TagValueSchema,
  FolderListSchema,
  FieldsMapSchema,
} from '../components'

export const dataIntegrationsHandler = new Hono()
  .get(
    '/dataIntegrations',
    sValidator(
      'query',
      z.object({
        nextToken: z.string().regex(/.*/).min(1).max(1000).exactOptional(),
        maxResults: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(50),
          )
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
    '/dataIntegrations',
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
        Name: z
          .string()
          .regex(/^[a-zA-Z0-9\/\._\-]+$/)
          .min(1)
          .max(255)
          .meta({ description: 'The name of the DataIntegration.' }),
        Description: z
          .string()
          .regex(/.*/)
          .min(1)
          .max(1000)
          .meta({ description: 'A description of the DataIntegration.' })
          .exactOptional(),
        KmsKey: z
          .string()
          .regex(/.*\S.*/)
          .min(1)
          .max(255)
          .meta({ description: 'The KMS key for the DataIntegration.' }),
        SourceURI: z
          .string()
          .regex(
            /^(\w+\:\/\/[\w.-]+[\w\/!@#+=.-]+$)|(\w+\:\/\/[\w.-]+[\w\/!@#+=.-]+[\w\/!@#+=.-]+[\w\/!@#+=.,-]+$)/,
          )
          .min(1)
          .max(1000)
          .meta({ description: 'The URI of the data source.' }),
        ScheduleConfig: z
          .object({
            FirstExecutionFrom: z
              .intersection(
                NonBlankStringSchema,
                z
                  .any()
                  .meta({
                    description:
                      'The start date for objects to import in the first flow run as an Unix/epoch timestamp in milliseconds or in ISO-8601 format.',
                  }),
              )
              .exactOptional(),
            Object: z
              .intersection(
                ObjectSchema,
                z
                  .any()
                  .meta({ description: 'The name of the object to pull from the data source.' }),
              )
              .exactOptional(),
            ScheduleExpression: z
              .intersection(
                NonBlankStringSchema,
                z
                  .any()
                  .meta({ description: 'How often the data should be pulled from data source.' }),
              )
              .exactOptional(),
          })
          .meta({
            description: 'The name of the data and how often it should be pulled from the source.',
          }),
        Tags: z
          .record(z.string(), TagValueSchema)
          .meta({
            description:
              'The tags used to organize, track, or control access for this resource. For example, { "tags": {"key1":"value1", "key2":"value2"} }.',
          })
          .exactOptional(),
        ClientToken: z
          .string()
          .regex(/.*/)
          .min(1)
          .max(2048)
          .meta({
            description:
              'A unique, case-sensitive identifier that you provide to ensure the idempotency of the request. If not provided, the Amazon Web Services SDK populates this field. For more information about idempotency, see <a href="https://aws.amazon.com/builders-library/making-retries-safe-with-idempotent-APIs/">Making retries safe with idempotent APIs</a>.',
          })
          .exactOptional(),
        FileConfiguration: z
          .object({
            Folders: z
              .intersection(
                FolderListSchema,
                z
                  .any()
                  .meta({
                    description:
                      'Identifiers for the source folders to pull all files from recursively.',
                  }),
              )
              .exactOptional(),
            Filters: z
              .intersection(
                FieldsMapSchema,
                z
                  .any()
                  .meta({
                    description: 'Restrictions for what files should be pulled from the source.',
                  }),
              )
              .exactOptional(),
          })
          .meta({
            description: 'The configuration for what files should be pulled from the source.',
          })
          .exactOptional(),
        ObjectConfiguration: z
          .record(z.string(), FieldsMapSchema)
          .meta({
            description: 'The configuration for what data should be pulled from the source.',
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/dataIntegrations/:Identifier',
    sValidator(
      'param',
      z.object({
        Identifier: z
          .string()
          .regex(/.*\S.*/)
          .min(1)
          .max(255),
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
    '/dataIntegrations/:Identifier',
    sValidator(
      'param',
      z.object({
        Identifier: z
          .string()
          .regex(/.*\S.*/)
          .min(1)
          .max(255),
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
  .patch(
    '/dataIntegrations/:Identifier',
    sValidator(
      'param',
      z.object({
        Identifier: z
          .string()
          .regex(/.*\S.*/)
          .min(1)
          .max(255),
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
    sValidator(
      'json',
      z.object({
        Name: z
          .string()
          .regex(/^[a-zA-Z0-9\/\._\-]+$/)
          .min(1)
          .max(255)
          .meta({ description: 'The name of the DataIntegration.' })
          .exactOptional(),
        Description: z
          .string()
          .regex(/.*/)
          .min(1)
          .max(1000)
          .meta({ description: 'A description of the DataIntegration.' })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/dataIntegrations/:Identifier/associations',
    sValidator(
      'param',
      z.object({
        Identifier: z
          .string()
          .regex(/.*\S.*/)
          .min(1)
          .max(255),
      }),
    ),
    sValidator(
      'query',
      z.object({
        nextToken: z.string().regex(/.*/).min(1).max(1000).exactOptional(),
        maxResults: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(50),
          )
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
