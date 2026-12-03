import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import {
  NotFoundExceptionSchema,
  GetProfileResponseSchema,
  GetProfileRequestSchema,
} from '../components'

export const xAmzTargetAlexaForBusinessGetProfileHandler = new Hono().post(
  '/#X-Amz-Target=AlexaForBusiness.GetProfile',
  describeRoute({
    operationId: 'GetProfile',
    description: 'Gets the details of a room profile by profile ARN.',
    responses: {
      '200': {
        description: 'Success',
        content: { 'application/json': { schema: resolver(GetProfileResponseSchema) } },
      },
      '480': {
        description: 'NotFoundException',
        content: { 'application/json': { schema: resolver(NotFoundExceptionSchema) } },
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
      'x-amz-target': "'AlexaForBusiness.GetProfile'",
    }),
  ),
  validator('json', GetProfileRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
