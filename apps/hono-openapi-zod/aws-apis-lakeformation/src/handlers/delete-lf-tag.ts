import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import {
  EntityNotFoundExceptionSchema,
  InvalidInputExceptionSchema,
  InternalServiceExceptionSchema,
  OperationTimeoutExceptionSchema,
  AccessDeniedExceptionSchema,
  DeleteLFTagResponseSchema,
} from '../components'

export const deleteLfTagHandler = new Hono().post(
  '/DeleteLFTag',
  describeRoute({
    operationId: 'DeleteLFTag',
    description:
      'Deletes the specified LF-tag given a key name. If the input parameter tag key was not found, then the operation will throw an exception. When you delete an LF-tag, the <code>LFTagPolicy</code> attached to the LF-tag becomes invalid. If the deleted LF-tag was still assigned to any resource, the tag policy attach to the deleted LF-tag will no longer be applied to the resource.',
    responses: {
      '200': {
        description: 'Success',
        content: { 'application/json': { schema: resolver(DeleteLFTagResponseSchema) } },
      },
      '480': {
        description: 'EntityNotFoundException',
        content: { 'application/json': { schema: resolver(EntityNotFoundExceptionSchema) } },
      },
      '481': {
        description: 'InvalidInputException',
        content: { 'application/json': { schema: resolver(InvalidInputExceptionSchema) } },
      },
      '482': {
        description: 'InternalServiceException',
        content: { 'application/json': { schema: resolver(InternalServiceExceptionSchema) } },
      },
      '483': {
        description: 'OperationTimeoutException',
        content: { 'application/json': { schema: resolver(OperationTimeoutExceptionSchema) } },
      },
      '484': {
        description: 'AccessDeniedException',
        content: { 'application/json': { schema: resolver(AccessDeniedExceptionSchema) } },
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
      TagKey: z
        .string()
        .regex(/^([\p{L}\p{Z}\p{N}_.:\/=+\-@%]*)$/u)
        .min(1)
        .max(128)
        .meta({ description: 'The key-name for the LF-tag to delete.' }),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
