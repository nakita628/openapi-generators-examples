import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import {
  InternalServerExceptionSchema,
  InvalidRequestExceptionSchema,
  GetNamedQueryOutputSchema,
  GetNamedQueryInputSchema,
} from '../components'

export const xAmzTargetAmazonAthenaGetNamedQueryHandler = new Hono().post(
  '/#X-Amz-Target=AmazonAthena.GetNamedQuery',
  describeRoute({
    operationId: 'GetNamedQuery',
    description:
      'Returns information about a single query. Requires that you have access to the workgroup in which the query was saved.',
    responses: {
      '200': {
        description: 'Success',
        content: { 'application/json': { schema: resolver(GetNamedQueryOutputSchema) } },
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
      'x-amz-target': z.literal('AmazonAthena.GetNamedQuery'),
    }),
  ),
  validator('json', GetNamedQueryInputSchema),
  (c) => { throw new Error('Not implemented') },
)
