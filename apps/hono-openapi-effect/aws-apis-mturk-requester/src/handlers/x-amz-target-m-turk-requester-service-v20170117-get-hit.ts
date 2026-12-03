import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
import {
  ServiceFaultSchema,
  RequestErrorSchema,
  GetHITResponseSchema,
  GetHITRequestSchema,
} from '../components'

export const xAmzTargetMTurkRequesterServiceV20170117GetHitHandler = new Hono().post(
  '/#X-Amz-Target=MTurkRequesterServiceV20170117.GetHIT',
  describeRoute({
    operationId: 'GetHIT',
    description: ' The <code>GetHIT</code> operation retrieves the details of the specified HIT. ',
    responses: {
      '200': {
        description: 'Success',
        content: {
          'application/json': { schema: resolver(Schema.toStandardSchemaV1(GetHITResponseSchema)) },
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
        'x-amz-target': Schema.Literal('MTurkRequesterServiceV20170117.GetHIT'),
      }),
    ),
  ),
  validator('json', Schema.toStandardSchemaV1(GetHITRequestSchema)),
  (c) => { throw new Error('Not implemented') },
)
