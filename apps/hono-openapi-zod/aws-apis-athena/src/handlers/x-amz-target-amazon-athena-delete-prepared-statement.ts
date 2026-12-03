import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import {
  InternalServerExceptionSchema,
  InvalidRequestExceptionSchema,
  ResourceNotFoundExceptionSchema,
  DeletePreparedStatementOutputSchema,
  DeletePreparedStatementInputSchema,
} from '../components'

export const xAmzTargetAmazonAthenaDeletePreparedStatementHandler = new Hono().post(
  '/#X-Amz-Target=AmazonAthena.DeletePreparedStatement',
  describeRoute({
    operationId: 'DeletePreparedStatement',
    description:
      'Deletes the prepared statement with the specified name from the specified workgroup.',
    responses: {
      '200': {
        description: 'Success',
        content: { 'application/json': { schema: resolver(DeletePreparedStatementOutputSchema) } },
      },
      '480': {
        description: 'InternalServerException',
        content: { 'application/json': { schema: resolver(InternalServerExceptionSchema) } },
      },
      '481': {
        description: 'InvalidRequestException',
        content: { 'application/json': { schema: resolver(InvalidRequestExceptionSchema) } },
      },
      '482': {
        description: 'ResourceNotFoundException',
        content: { 'application/json': { schema: resolver(ResourceNotFoundExceptionSchema) } },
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
      'x-amz-target': z.literal('AmazonAthena.DeletePreparedStatement'),
    }),
  ),
  validator('json', DeletePreparedStatementInputSchema),
  (c) => { throw new Error('Not implemented') },
)
