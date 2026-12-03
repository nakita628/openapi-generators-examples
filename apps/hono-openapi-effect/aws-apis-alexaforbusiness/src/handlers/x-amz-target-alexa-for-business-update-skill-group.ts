import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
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
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(UpdateSkillGroupResponseSchema)),
          },
        },
      },
      '480': {
        description: 'NotFoundException',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(NotFoundExceptionSchema)),
          },
        },
      },
      '481': {
        description: 'NameInUseException',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(NameInUseExceptionSchema)),
          },
        },
      },
      '482': {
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
        'x-amz-target': Schema.Literal('AlexaForBusiness.UpdateSkillGroup'),
      }),
    ),
  ),
  validator('json', Schema.toStandardSchemaV1(UpdateSkillGroupRequestSchema)),
  (c) => { throw new Error('Not implemented') },
)
