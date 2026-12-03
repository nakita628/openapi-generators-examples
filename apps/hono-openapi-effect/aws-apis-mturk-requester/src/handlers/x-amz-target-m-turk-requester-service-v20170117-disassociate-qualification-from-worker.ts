import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
import {
  ServiceFaultSchema,
  RequestErrorSchema,
  DisassociateQualificationFromWorkerResponseSchema,
  DisassociateQualificationFromWorkerRequestSchema,
} from '../components'

export const xAmzTargetMTurkRequesterServiceV20170117DisassociateQualificationFromWorkerHandler =
  new Hono().post(
    '/#X-Amz-Target=MTurkRequesterServiceV20170117.DisassociateQualificationFromWorker',
    describeRoute({
      operationId: 'DisassociateQualificationFromWorker',
      description:
        '<p> The <code>DisassociateQualificationFromWorker</code> revokes a previously granted Qualification from a user. </p> <p> You can provide a text message explaining why the Qualification was revoked. The user who had the Qualification can see this message. </p>',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(DisassociateQualificationFromWorkerResponseSchema),
              ),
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
            'MTurkRequesterServiceV20170117.DisassociateQualificationFromWorker',
          ),
        }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(DisassociateQualificationFromWorkerRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
