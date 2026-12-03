import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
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
    type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'AmazonAthena.GetNamedQuery'",
    }),
  ),
  validator('json', GetNamedQueryInputSchema),
  (c) => { throw new Error('Not implemented') },
)
