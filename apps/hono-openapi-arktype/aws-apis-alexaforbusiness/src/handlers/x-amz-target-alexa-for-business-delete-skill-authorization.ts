import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import {
  NotFoundExceptionSchema,
  ConcurrentModificationExceptionSchema,
  DeleteSkillAuthorizationResponseSchema,
  DeleteSkillAuthorizationRequestSchema,
} from '../components'

export const xAmzTargetAlexaForBusinessDeleteSkillAuthorizationHandler = new Hono().post(
  '/#X-Amz-Target=AlexaForBusiness.DeleteSkillAuthorization',
  describeRoute({
    operationId: 'DeleteSkillAuthorization',
    description: 'Unlinks a third-party account from a skill.',
    responses: {
      '200': {
        description: 'Success',
        content: {
          'application/json': { schema: resolver(DeleteSkillAuthorizationResponseSchema) },
        },
      },
      '480': {
        description: 'NotFoundException',
        content: { 'application/json': { schema: resolver(NotFoundExceptionSchema) } },
      },
      '481': {
        description: 'ConcurrentModificationException',
        content: {
          'application/json': { schema: resolver(ConcurrentModificationExceptionSchema) },
        },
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
      'x-amz-target': "'AlexaForBusiness.DeleteSkillAuthorization'",
    }),
  ),
  validator('json', DeleteSkillAuthorizationRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
