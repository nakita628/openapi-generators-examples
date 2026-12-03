import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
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
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(AssociateSkillGroupWithRoomResponseSchema)),
          },
        },
      },
      '480': {
        description: 'ConcurrentModificationException',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(ConcurrentModificationExceptionSchema)),
          },
        },
      },
    },
  }),
  validator(
    'header',
    Schema.toStandardSchemaV1(
      Schema.Struct({
        'x-amz-content-sha256': Schema.optionalKey(Schema.String),
        'x-amz-date': Schema.optionalKey(Schema.String),
        'x-amz-algorithm': Schema.optionalKey(Schema.String),
        'x-amz-credential': Schema.optionalKey(Schema.String),
        'x-amz-security-token': Schema.optionalKey(Schema.String),
        'x-amz-signature': Schema.optionalKey(Schema.String),
        'x-amz-signedheaders': Schema.optionalKey(Schema.String),
        'x-amz-target': Schema.Literal('AlexaForBusiness.AssociateSkillGroupWithRoom'),
      }),
    ),
  ),
  validator('json', Schema.toStandardSchemaV1(AssociateSkillGroupWithRoomRequestSchema)),
  (c) => { throw new Error('Not implemented') },
)
