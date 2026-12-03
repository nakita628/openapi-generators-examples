import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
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
          'application/json': { schema: resolver(RetrieveTapeRecoveryPointOutputSchema) },
        },
      },
      '480': {
        description: 'InvalidGatewayRequestException',
        content: { 'application/json': { schema: resolver(InvalidGatewayRequestExceptionSchema) } },
      },
      '481': {
        description: 'InternalServerError',
        content: { 'application/json': { schema: resolver(InternalServerErrorSchema) } },
      },
    },
  }),
  validator(
    'header',
    type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'StorageGateway_20130630.RetrieveTapeRecoveryPoint'",
    }),
  ),
  validator('json', RetrieveTapeRecoveryPointInputSchema),
  (c) => { throw new Error('Not implemented') },
)
