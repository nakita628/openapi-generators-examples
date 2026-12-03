import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import {
  NotFoundExceptionSchema,
  ConcurrentModificationExceptionSchema,
  DisassociateSkillFromUsersResponseSchema,
  DisassociateSkillFromUsersRequestSchema,
} from '../components'

export const xAmzTargetAlexaForBusinessDisassociateSkillFromUsersHandler = new Hono().post(
  '/#X-Amz-Target=AlexaForBusiness.DisassociateSkillFromUsers',
  describeRoute({
    operationId: 'DisassociateSkillFromUsers',
    description:
      'Makes a private skill unavailable for enrolled users and prevents them from enabling it on their devices.',
    responses: {
      '200': {
        description: 'Success',
        content: {
          'application/json': { schema: resolver(DisassociateSkillFromUsersResponseSchema) },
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
      'x-amz-target': "'AlexaForBusiness.DisassociateSkillFromUsers'",
    }),
  ),
  validator('json', DisassociateSkillFromUsersRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
