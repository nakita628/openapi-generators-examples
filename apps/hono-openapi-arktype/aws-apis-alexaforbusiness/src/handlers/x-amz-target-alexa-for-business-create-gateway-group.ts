import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import {
  LimitExceededExceptionSchema,
  AlreadyExistsExceptionSchema,
  CreateGatewayGroupResponseSchema,
  CreateGatewayGroupRequestSchema,
} from '../components'

export const xAmzTargetAlexaForBusinessCreateGatewayGroupHandler = new Hono().post(
  '/#X-Amz-Target=AlexaForBusiness.CreateGatewayGroup',
  describeRoute({
    operationId: 'CreateGatewayGroup',
    description: 'Creates a gateway group with the specified details.',
    responses: {
      '200': {
        description: 'Success',
        content: { 'application/json': { schema: resolver(CreateGatewayGroupResponseSchema) } },
      },
      '480': {
        description: 'AlreadyExistsException',
        content: { 'application/json': { schema: resolver(AlreadyExistsExceptionSchema) } },
      },
      '481': {
        description: 'LimitExceededException',
        content: { 'application/json': { schema: resolver(LimitExceededExceptionSchema) } },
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
      'x-amz-target': "'AlexaForBusiness.CreateGatewayGroup'",
    }),
  ),
  validator('json', CreateGatewayGroupRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
