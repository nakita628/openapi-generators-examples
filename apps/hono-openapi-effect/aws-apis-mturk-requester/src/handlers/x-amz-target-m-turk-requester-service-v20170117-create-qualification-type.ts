import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
import {
  ServiceFaultSchema,
  RequestErrorSchema,
  CreateQualificationTypeResponseSchema,
  CreateQualificationTypeRequestSchema,
} from '../components'

export const xAmzTargetMTurkRequesterServiceV20170117CreateQualificationTypeHandler =
  new Hono().post(
    '/#X-Amz-Target=MTurkRequesterServiceV20170117.CreateQualificationType',
    describeRoute({
      operationId: 'CreateQualificationType',
      description:
        ' The <code>CreateQualificationType</code> operation creates a new Qualification type, which is represented by a <code>QualificationType</code> data structure. ',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(CreateQualificationTypeResponseSchema)),
            },
          },
        },
        '480': {
          description: 'ServiceFault',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ServiceFaultSchema)) },
          },
        },
        '481': {
          description: 'RequestError',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(RequestErrorSchema)) },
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
          'x-amz-target': Schema.Literal('MTurkRequesterServiceV20170117.CreateQualificationType'),
        }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(CreateQualificationTypeRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
