import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import {
  LimitExceededExceptionSchema,
  ConcurrentModificationExceptionSchema,
  AlreadyExistsExceptionSchema,
  CreateSkillGroupResponseSchema,
  CreateSkillGroupRequestSchema,
} from '../components'

export const xAmzTargetAlexaForBusinessCreateSkillGroupHandler = new Hono().post(
  '/#X-Amz-Target=AlexaForBusiness.CreateSkillGroup',
  describeRoute({
    operationId: 'CreateSkillGroup',
    description: 'Creates a skill group with a specified name and description.',
    responses: {
      '200': {
        description: 'Success',
        content: { 'application/json': { schema: resolver(CreateSkillGroupResponseSchema) } },
      },
      '480': {
        description: 'AlreadyExistsException',
        content: { 'application/json': { schema: resolver(AlreadyExistsExceptionSchema) } },
      },
      '481': {
        description: 'LimitExceededException',
        content: { 'application/json': { schema: resolver(LimitExceededExceptionSchema) } },
      },
      '482': {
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
      'x-amz-target': "'AlexaForBusiness.CreateSkillGroup'",
    }),
  ),
  validator('json', CreateSkillGroupRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
