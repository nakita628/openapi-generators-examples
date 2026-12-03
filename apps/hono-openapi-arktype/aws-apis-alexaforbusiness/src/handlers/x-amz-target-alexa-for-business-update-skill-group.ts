import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import {
  NotFoundExceptionSchema,
  ConcurrentModificationExceptionSchema,
  NameInUseExceptionSchema,
  UpdateSkillGroupResponseSchema,
  UpdateSkillGroupRequestSchema,
} from '../components'

export const xAmzTargetAlexaForBusinessUpdateSkillGroupHandler = new Hono().post(
  '/#X-Amz-Target=AlexaForBusiness.UpdateSkillGroup',
  describeRoute({
    operationId: 'UpdateSkillGroup',
    description: 'Updates skill group details by skill group ARN.',
    responses: {
      '200': {
        description: 'Success',
        content: { 'application/json': { schema: resolver(UpdateSkillGroupResponseSchema) } },
      },
      '480': {
        description: 'NotFoundException',
        content: { 'application/json': { schema: resolver(NotFoundExceptionSchema) } },
      },
      '481': {
        description: 'NameInUseException',
        content: { 'application/json': { schema: resolver(NameInUseExceptionSchema) } },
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
      'x-amz-target': "'AlexaForBusiness.UpdateSkillGroup'",
    }),
  ),
  validator('json', UpdateSkillGroupRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
