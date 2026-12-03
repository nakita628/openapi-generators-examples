import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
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
    v.object({
      'x-amz-content-sha256': v.optional(v.string()),
      'x-amz-date': v.optional(v.string()),
      'x-amz-algorithm': v.optional(v.string()),
      'x-amz-credential': v.optional(v.string()),
      'x-amz-security-token': v.optional(v.string()),
      'x-amz-signature': v.optional(v.string()),
      'x-amz-signedheaders': v.optional(v.string()),
      'x-amz-target': v.literal('AmazonAthena.GetNamedQuery'),
    }),
  ),
  validator('json', GetNamedQueryInputSchema),
  (c) => { throw new Error('Not implemented') },
)
