import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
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
    v.object({
      'x-amz-content-sha256': v.optional(v.string()),
      'x-amz-date': v.optional(v.string()),
      'x-amz-algorithm': v.optional(v.string()),
      'x-amz-credential': v.optional(v.string()),
      'x-amz-security-token': v.optional(v.string()),
      'x-amz-signature': v.optional(v.string()),
      'x-amz-signedheaders': v.optional(v.string()),
      'x-amz-target': v.literal('AlexaForBusiness.CreateGatewayGroup'),
    }),
  ),
  validator('json', CreateGatewayGroupRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
