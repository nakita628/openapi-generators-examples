import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
import {
  ServiceFaultSchema,
  RequestErrorSchema,
  DeleteQualificationTypeResponseSchema,
  DeleteQualificationTypeRequestSchema,
} from '../components'

export const xAmzTargetMTurkRequesterServiceV20170117DeleteQualificationTypeHandler =
  new Hono().post(
    '/#X-Amz-Target=MTurkRequesterServiceV20170117.DeleteQualificationType',
    describeRoute({
      operationId: 'DeleteQualificationType',
      description:
        '<p> The <code>DeleteQualificationType</code> deletes a Qualification type and deletes any HIT types that are associated with the Qualification type. </p> <p>This operation does not revoke Qualifications already assigned to Workers because the Qualifications might be needed for active HITs. If there are any pending requests for the Qualification type, Amazon Mechanical Turk rejects those requests. After you delete a Qualification type, you can no longer use it to create HITs or HIT types.</p> <note> <p>DeleteQualificationType must wait for all the HITs that use the deleted Qualification type to be deleted before completing. It may take up to 48 hours before DeleteQualificationType completes and the unique name of the Qualification type is available for reuse with CreateQualificationType.</p> </note>',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(DeleteQualificationTypeResponseSchema)),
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
          'x-amz-target': Schema.Literal('MTurkRequesterServiceV20170117.DeleteQualificationType'),
        }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(DeleteQualificationTypeRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
