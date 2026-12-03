import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import {
  EntityNotFoundExceptionSchema,
  InvalidInputExceptionSchema,
  InternalServiceExceptionSchema,
  OperationTimeoutExceptionSchema,
  AccessDeniedExceptionSchema,
  DeleteDataCellsFilterResponseSchema,
} from '../components'

export const deleteDataCellsFilterHandler = new Hono().post(
  '/DeleteDataCellsFilter',
  describeRoute({
    operationId: 'DeleteDataCellsFilter',
    description: 'Deletes a data cell filter.',
    responses: {
      '200': {
        description: 'Success',
        content: { 'application/json': { schema: resolver(DeleteDataCellsFilterResponseSchema) } },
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
      TableCatalogId: z
        .string()
        .min(1)
        .max(255)
        .meta({ description: 'The ID of the catalog to which the table belongs.' })
        .exactOptional(),
      DatabaseName: z
        .string()
        .min(1)
        .max(255)
        .meta({ description: 'A database in the Glue Data Catalog.' })
        .exactOptional(),
      TableName: z
        .string()
        .min(1)
        .max(255)
        .meta({ description: 'A table in the database.' })
        .exactOptional(),
      Name: z
        .string()
        .min(1)
        .max(255)
        .meta({ description: 'The name given by the user to the data filter cell.' })
        .exactOptional(),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
