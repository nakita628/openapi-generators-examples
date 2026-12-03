import { Elysia } from 'elysia'
import {
  CreateTapePoolInputSchema,
  CreateTapePoolOutputSchema,
  InternalServerErrorSchema,
  InvalidGatewayRequestExceptionSchema,
  PoolARNSchema,
  PoolNameSchema,
  RetentionLockTimeInDaysSchema,
  RetentionLockTypeSchema,
  TagSchema,
  TagKeySchema,
  TagValueSchema,
  TagsSchema,
  TapeStorageClassSchema,
} from '../../components/schemas'
import { XAmzTargetStoragegateway20130630CreatetapepoolModel } from './model'

export const xAmzTargetStoragegateway20130630Createtapepool = new Elysia()
  .model({
    CreateTapePoolInput: CreateTapePoolInputSchema,
    CreateTapePoolOutput: CreateTapePoolOutputSchema,
    InternalServerError: InternalServerErrorSchema,
    InvalidGatewayRequestException: InvalidGatewayRequestExceptionSchema,
    PoolARN: PoolARNSchema,
    PoolName: PoolNameSchema,
    RetentionLockTimeInDays: RetentionLockTimeInDaysSchema,
    RetentionLockType: RetentionLockTypeSchema,
    Tag: TagSchema,
    TagKey: TagKeySchema,
    TagValue: TagValueSchema,
    Tags: TagsSchema,
    TapeStorageClass: TapeStorageClassSchema,
  })
  .post('/#X-Amz-Target=StorageGateway_20130630.CreateTapePool', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetStoragegateway20130630CreatetapepoolModel.CreateTapePoolHeaders,
    body: 'CreateTapePoolInput',
    response: {
      200: 'CreateTapePoolOutput',
      480: 'InvalidGatewayRequestException',
      481: 'InternalServerError',
    },
    detail: {
      tags: [],
      description:
        'Creates a new custom tape pool. You can use custom tape pool to enable tape retention lock on tapes that are archived in the custom pool.',
      operationId: 'CreateTapePool',
    },
  })
