import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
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
    type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'AmazonAthena.UpdateNamedQuery'",
    }),
  ),
  validator('json', UpdateNamedQueryInputSchema),
  (c) => { throw new Error('Not implemented') },
)
