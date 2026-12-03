import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
import {
  ServiceFaultSchema,
  RequestErrorSchema,
  RejectQualificationRequestResponseSchema,
  RejectQualificationRequestRequestSchema,
} from '../components'

export const xAmzTargetMTurkRequesterServiceV20170117RejectQualificationRequestHandler =
  new Hono().post(
    '/#X-Amz-Target=MTurkRequesterServiceV20170117.RejectQualificationRequest',
    describeRoute({
      operationId: 'RejectQualificationRequest',
      description:
        "<p> The <code>RejectQualificationRequest</code> operation rejects a user's request for a Qualification. </p> <p> You can provide a text message explaining why the request was rejected. The Worker who made the request can see this message.</p>",
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(RejectQualificationRequestResponseSchema)),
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
          'x-amz-target': Schema.Literal(
            'MTurkRequesterServiceV20170117.RejectQualificationRequest',
          ),
        }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(RejectQualificationRequestRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
