import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
import {
  ConcurrentModificationExceptionSchema,
  PutRoomSkillParameterResponseSchema,
  PutRoomSkillParameterRequestSchema,
} from '../components'

export const xAmzTargetAlexaForBusinessPutRoomSkillParameterHandler = new Hono().post(
  '/#X-Amz-Target=AlexaForBusiness.PutRoomSkillParameter',
  describeRoute({
    operationId: 'PutRoomSkillParameter',
    description:
      'Updates room skill parameter details by room, skill, and parameter key ID. Not all skills have a room skill parameter.',
    responses: {
      '200': {
        description: 'Success',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(PutRoomSkillParameterResponseSchema)),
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
        'x-amz-target': Schema.Literal('AlexaForBusiness.PutRoomSkillParameter'),
      }),
    ),
  ),
  validator('json', Schema.toStandardSchemaV1(PutRoomSkillParameterRequestSchema)),
  (c) => { throw new Error('Not implemented') },
)
