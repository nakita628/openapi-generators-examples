import { Elysia } from 'elysia'
import {
  AssignTapePoolInputSchema,
  AssignTapePoolOutputSchema,
  InternalServerErrorSchema,
  InvalidGatewayRequestExceptionSchema,
  PoolIdSchema,
  TapeARNSchema,
  BooleanSchema,
} from '../../components/schemas'
import { XAmzTargetStoragegateway20130630AssigntapepoolModel } from './model'

export const xAmzTargetStoragegateway20130630Assigntapepool = new Elysia()
  .model({
    AssignTapePoolInput: AssignTapePoolInputSchema,
    AssignTapePoolOutput: AssignTapePoolOutputSchema,
    InternalServerError: InternalServerErrorSchema,
    InvalidGatewayRequestException: InvalidGatewayRequestExceptionSchema,
    PoolId: PoolIdSchema,
    TapeARN: TapeARNSchema,
    Boolean: BooleanSchema,
  })
  .post('/#X-Amz-Target=StorageGateway_20130630.AssignTapePool', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetStoragegateway20130630AssigntapepoolModel.AssignTapePoolHeaders,
    body: 'AssignTapePoolInput',
    response: {
      200: 'AssignTapePoolOutput',
      480: 'InvalidGatewayRequestException',
      481: 'InternalServerError',
    },
    detail: {
      tags: [],
      description:
        'Assigns a tape to a tape pool for archiving. The tape assigned to a pool is archived in the S3 storage class that is associated with the pool. When you use your backup application to eject the tape, the tape is archived directly into the S3 storage class (S3 Glacier or S3 Glacier Deep Archive) that corresponds to the pool.',
      operationId: 'AssignTapePool',
    },
  })
