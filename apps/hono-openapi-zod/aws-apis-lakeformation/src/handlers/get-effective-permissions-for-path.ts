import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import {
  EntityNotFoundExceptionSchema,
  InvalidInputExceptionSchema,
  InternalServiceExceptionSchema,
  OperationTimeoutExceptionSchema,
  GetEffectivePermissionsForPathResponseSchema,
} from '../components'

export const getEffectivePermissionsForPathHandler = new Hono().post(
  '/GetEffectivePermissionsForPath',
  describeRoute({
    operationId: 'GetEffectivePermissionsForPath',
    description:
      'Returns the Lake Formation permissions for a specified table or database resource located at a path in Amazon S3. <code>GetEffectivePermissionsForPath</code> will not return databases and tables if the catalog is encrypted.',
    responses: {
      '200': {
        description: 'Success',
        content: {
          'application/json': { schema: resolver(GetEffectivePermissionsForPathResponseSchema) },
        },
      },
      '480': {
        description: 'InvalidInputException',
        content: { 'application/json': { schema: resolver(InvalidInputExceptionSchema) } },
      },
      '481': {
        description: 'EntityNotFoundException',
        content: { 'application/json': { schema: resolver(EntityNotFoundExceptionSchema) } },
      },
      '482': {
        description: 'OperationTimeoutException',
        content: { 'application/json': { schema: resolver(OperationTimeoutExceptionSchema) } },
      },
      '483': {
        description: 'InternalServiceException',
        content: { 'application/json': { schema: resolver(InternalServiceExceptionSchema) } },
      },
    },
  }),
  validator(
    'query',
    z.object({ MaxResults: z.string().exactOptional(), NextToken: z.string().exactOptional() }),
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
      ResourceArn: z
        .string()
        .meta({
          description:
            'The Amazon Resource Name (ARN) of the resource for which you want to get permissions.',
        }),
      NextToken: z
        .string()
        .meta({
          description: 'A continuation token, if this is not the first call to retrieve this list.',
        })
        .exactOptional(),
      MaxResults: z
        .int()
        .min(1)
        .max(1000)
        .meta({ description: 'The maximum number of results to return.' })
        .exactOptional(),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
