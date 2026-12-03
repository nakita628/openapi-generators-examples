import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import {
  NotFoundExceptionSchema,
  ConcurrentModificationExceptionSchema,
  AssociateSkillWithUsersResponseSchema,
  AssociateSkillWithUsersRequestSchema,
} from '../components'

export const xAmzTargetAlexaForBusinessAssociateSkillWithUsersHandler = new Hono().post(
  '/#X-Amz-Target=AlexaForBusiness.AssociateSkillWithUsers',
  describeRoute({
    operationId: 'AssociateSkillWithUsers',
    description: 'Makes a private skill available for enrolled users to enable on their devices.',
    responses: {
      '200': {
        description: 'Success',
        content: {
          'application/json': { schema: resolver(AssociateSkillWithUsersResponseSchema) },
        },
      },
      '480': {
        description: 'ConcurrentModificationException',
        content: {
          'application/json': { schema: resolver(ConcurrentModificationExceptionSchema) },
        },
      },
      '481': {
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
      'x-amz-target': "'AlexaForBusiness.AssociateSkillWithUsers'",
    }),
  ),
  validator('json', AssociateSkillWithUsersRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
