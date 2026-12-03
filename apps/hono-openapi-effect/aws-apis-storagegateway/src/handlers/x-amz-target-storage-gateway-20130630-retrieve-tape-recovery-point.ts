import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
import {
  InvalidGatewayRequestExceptionSchema,
  InternalServerErrorSchema,
  RetrieveTapeRecoveryPointOutputSchema,
  RetrieveTapeRecoveryPointInputSchema,
} from '../components'

export const xAmzTargetStorageGateway20130630RetrieveTapeRecoveryPointHandler = new Hono().post(
  '/#X-Amz-Target=StorageGateway_20130630.RetrieveTapeRecoveryPoint',
  describeRoute({
    operationId: 'RetrieveTapeRecoveryPoint',
    description:
      '<p>Retrieves the recovery point for the specified virtual tape. This operation is only supported in the tape gateway type.</p> <p>A recovery point is a point in time view of a virtual tape at which all the data on the tape is consistent. If your gateway crashes, virtual tapes that have recovery points can be recovered to a new gateway.</p> <note> <p>The virtual tape can be retrieved to only one gateway. The retrieved tape is read-only. The virtual tape can be retrieved to only a tape gateway. There is no charge for retrieving recovery points.</p> </note>',
    responses: {
      '200': {
        description: 'Success',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(RetrieveTapeRecoveryPointOutputSchema)),
          },
        },
      },
      '480': {
        description: 'InvalidGatewayRequestException',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(InvalidGatewayRequestExceptionSchema)),
          },
        },
      },
      '481': {
        description: 'InternalServerError',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(InternalServerErrorSchema)),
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
        'x-amz-target': Schema.Literal('StorageGateway_20130630.RetrieveTapeRecoveryPoint'),
      }),
    ),
  ),
  validator('json', Schema.toStandardSchemaV1(RetrieveTapeRecoveryPointInputSchema)),
  (c) => { throw new Error('Not implemented') },
)
