import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import {
  ConcurrentModificationExceptionSchema,
  AssociateSkillGroupWithRoomResponseSchema,
  AssociateSkillGroupWithRoomRequestSchema,
} from '../components'

export const xAmzTargetAlexaForBusinessAssociateSkillGroupWithRoomHandler = new Hono().post(
  '/#X-Amz-Target=AlexaForBusiness.AssociateSkillGroupWithRoom',
  describeRoute({
    operationId: 'AssociateSkillGroupWithRoom',
    description:
      'Associates a skill group with a given room. This enables all skills in the associated skill group on all devices in the room.',
    responses: {
      '200': {
        description: 'Success',
        content: {
          'application/json': { schema: resolver(AssociateSkillGroupWithRoomResponseSchema) },
        },
      },
      '480': {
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
      'x-amz-target': "'AlexaForBusiness.AssociateSkillGroupWithRoom'",
    }),
  ),
  validator('json', AssociateSkillGroupWithRoomRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
