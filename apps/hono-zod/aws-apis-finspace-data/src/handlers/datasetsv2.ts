import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import {
  OwnerNameSchema,
  PhoneNumberSchema,
  EmailSchema,
  PermissionGroupIdSchema,
  ResourcePermissionsListSchema,
  SchemaDefinitionSchema,
} from '../components'

export const datasetsv2Handler = new Hono()
  .get(
    '/datasetsv2',
    sValidator(
      'query',
      z.object({
        nextToken: z.string().exactOptional(),
        maxResults: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(100),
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
    '/datasetsv2',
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
        clientToken: z
          .string()
          .regex(/.*\S.*/)
          .min(1)
          .max(128)
          .meta({ description: 'Idempotence Token for API operations' })
          .exactOptional(),
        datasetTitle: z
          .string()
          .regex(/.*\S.*/)
          .min(1)
          .max(255)
          .meta({ description: 'Title for a given Dataset' }),
        kind: z.enum(['TABULAR', 'NON_TABULAR']).meta({ description: 'Dataset Kind' }),
        datasetDescription: z
          .string()
          .regex(/[\s\S]*/)
          .max(1000)
          .meta({ description: 'Description of a dataset' })
          .exactOptional(),
        ownerInfo: z
          .object({
            name: z
              .intersection(
                OwnerNameSchema,
                z.any().meta({ description: 'The name of the Dataset owner.' }),
              )
              .exactOptional(),
            phoneNumber: z
              .intersection(
                PhoneNumberSchema,
                z.any().meta({ description: 'Phone number for the Dataset owner.' }),
              )
              .exactOptional(),
            email: z
              .intersection(
                EmailSchema,
                z.any().meta({ description: 'Email address for the Dataset owner.' }),
              )
              .exactOptional(),
          })
          .meta({ description: 'A structure for Dataset owner info.' })
          .exactOptional(),
        permissionGroupParams: z
          .object({
            permissionGroupId: z
              .intersection(
                PermissionGroupIdSchema,
                z
                  .any()
                  .meta({
                    description: 'The unique identifier for the <code>PermissionGroup</code>.',
                  }),
              )
              .exactOptional(),
            datasetPermissions: z
              .intersection(
                ResourcePermissionsListSchema,
                z.any().meta({ description: 'List of resource permissions.' }),
              )
              .exactOptional(),
          })
          .meta({
            description:
              '<p>Permission group parameters for Dataset permissions.</p> <p>Here is an example of how you could specify the <code>PermissionGroupParams</code>:</p> <p> <code> { "permissionGroupId": "0r6fCRtSTUk4XPfXQe3M0g", "datasetPermissions": [ {"permission": "ViewDatasetDetails"}, {"permission": "AddDatasetData"}, {"permission": "EditDatasetMetadata"}, {"permission": "DeleteDataset"} ] } </code> </p>',
          }),
        alias: z
          .string()
          .regex(/^alias\/\S+/)
          .min(1)
          .max(255)
          .meta({ description: 'The unique resource identifier for a Dataset.' })
          .exactOptional(),
        schemaDefinition: z
          .object({
            tabularSchemaConfig: z
              .intersection(
                SchemaDefinitionSchema,
                z
                  .any()
                  .meta({ description: 'The configuration for a schema on a tabular Dataset.' }),
              )
              .exactOptional(),
          })
          .meta({ description: 'A union of schema types.' })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/datasetsv2/:datasetId',
    sValidator(
      'param',
      z.object({
        datasetId: z
          .string()
          .regex(/[\s\S]*\S[\s\S]*/)
          .min(1)
          .max(255)
          .meta({ description: '1 - 255 character String' }),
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
  .put(
    '/datasetsv2/:datasetId',
    sValidator(
      'param',
      z.object({
        datasetId: z.string().min(1).max(26).meta({ description: 'ID for a given Dataset' }),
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
        clientToken: z
          .string()
          .regex(/.*\S.*/)
          .min(1)
          .max(128)
          .meta({ description: 'Idempotence Token for API operations' })
          .exactOptional(),
        datasetTitle: z
          .string()
          .regex(/.*\S.*/)
          .min(1)
          .max(255)
          .meta({ description: 'Title for a given Dataset' }),
        kind: z.enum(['TABULAR', 'NON_TABULAR']).meta({ description: 'Dataset Kind' }),
        datasetDescription: z
          .string()
          .regex(/[\s\S]*/)
          .max(1000)
          .meta({ description: 'Description of a dataset' })
          .exactOptional(),
        alias: z
          .string()
          .regex(/^alias\/\S+/)
          .min(1)
          .max(255)
          .meta({ description: 'The unique resource identifier for a Dataset.' })
          .exactOptional(),
        schemaDefinition: z
          .object({
            tabularSchemaConfig: z
              .intersection(
                SchemaDefinitionSchema,
                z
                  .any()
                  .meta({ description: 'The configuration for a schema on a tabular Dataset.' }),
              )
              .exactOptional(),
          })
          .meta({ description: 'A union of schema types.' })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/datasetsv2/:datasetId',
    sValidator(
      'param',
      z.object({
        datasetId: z.string().min(1).max(26).meta({ description: 'ID for a given Dataset' }),
      }),
    ),
    sValidator(
      'query',
      z.object({
        clientToken: z
          .string()
          .regex(/.*\S.*/)
          .min(1)
          .max(128)
          .meta({ description: 'Idempotence Token for API operations' })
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
