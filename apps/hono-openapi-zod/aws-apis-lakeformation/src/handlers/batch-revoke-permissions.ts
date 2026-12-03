import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import {
  InvalidInputExceptionSchema,
  OperationTimeoutExceptionSchema,
  BatchPermissionsRequestEntrySchema,
  BatchRevokePermissionsResponseSchema,
} from '../components'

export const batchRevokePermissionsHandler = new Hono().post(
  '/BatchRevokePermissions',
  describeRoute({
    operationId: 'BatchRevokePermissions',
    description: 'Batch operation to revoke permissions from the principal.',
    responses: {
      '200': {
        description: 'Success',
        content: { 'application/json': { schema: resolver(BatchRevokePermissionsResponseSchema) } },
      },
      '480': {
        description: 'InvalidInputException',
        content: { 'application/json': { schema: resolver(InvalidInputExceptionSchema) } },
      },
      '481': {
        description: 'OperationTimeoutException',
        content: { 'application/json': { schema: resolver(OperationTimeoutExceptionSchema) } },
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
      CatalogId: z
        .string()
        .min(1)
        .max(255)
        .meta({
          description:
            'The identifier for the Data Catalog. By default, the account ID. The Data Catalog is the persistent metadata store. It contains database definitions, table definitions, and other control information to manage your Lake Formation environment. ',
        })
        .exactOptional(),
      Entries: z
        .array(BatchPermissionsRequestEntrySchema)
        .meta({
          description:
            'A list of up to 20 entries for resource permissions to be revoked by batch operation to the principal.',
        }),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
