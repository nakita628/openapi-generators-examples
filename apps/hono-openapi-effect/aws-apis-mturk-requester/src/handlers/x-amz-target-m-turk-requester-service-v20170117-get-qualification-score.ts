import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
import {
  ServiceFaultSchema,
  RequestErrorSchema,
  GetQualificationScoreResponseSchema,
  GetQualificationScoreRequestSchema,
} from '../components'

export const xAmzTargetMTurkRequesterServiceV20170117GetQualificationScoreHandler = new Hono().post(
  '/#X-Amz-Target=MTurkRequesterServiceV20170117.GetQualificationScore',
  describeRoute({
    operationId: 'GetQualificationScore',
    description:
      "<p> The <code>GetQualificationScore</code> operation returns the value of a Worker's Qualification for a given Qualification type. </p> <p> To get a Worker's Qualification, you must know the Worker's ID. The Worker's ID is included in the assignment data returned by the <code>ListAssignmentsForHIT</code> operation. </p> <p>Only the owner of a Qualification type can query the value of a Worker's Qualification of that type.</p>",
    responses: {
      '200': {
        description: 'Success',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(GetQualificationScoreResponseSchema)),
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
        'x-amz-target': Schema.Literal('MTurkRequesterServiceV20170117.GetQualificationScore'),
      }),
    ),
  ),
  validator('json', Schema.toStandardSchemaV1(GetQualificationScoreRequestSchema)),
  (c) => { throw new Error('Not implemented') },
)
