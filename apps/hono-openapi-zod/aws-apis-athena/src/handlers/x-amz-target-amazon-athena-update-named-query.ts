import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import {
  InternalServerExceptionSchema,
  InvalidRequestExceptionSchema,
  UpdateNamedQueryOutputSchema,
  UpdateNamedQueryInputSchema,
} from '../components'

export const xAmzTargetAmazonAthenaUpdateNamedQueryHandler = new Hono().post(
  '/#X-Amz-Target=AmazonAthena.UpdateNamedQuery',
  describeRoute({
    operationId: 'UpdateNamedQuery',
    description: 'Updates a <a>NamedQuery</a> object. The database or workgroup cannot be updated.',
    responses: {
      '200': {
        description: 'Success',
        content: { 'application/json': { schema: resolver(UpdateNamedQueryOutputSchema) } },
      },
      '480': {
        description: 'InternalServerException',
        content: { 'application/json': { schema: resolver(InternalServerExceptionSchema) } },
      },
      '481': {
        description: 'InvalidRequestException',
        content: { 'application/json': { schema: resolver(InvalidRequestExceptionSchema) } },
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
      'x-amz-target': z.literal('AmazonAthena.UpdateNamedQuery'),
    }),
  ),
  validator('json', UpdateNamedQueryInputSchema),
  (c) => { throw new Error('Not implemented') },
)
