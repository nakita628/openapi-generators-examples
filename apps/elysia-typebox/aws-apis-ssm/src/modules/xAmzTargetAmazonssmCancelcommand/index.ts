import { Elysia } from 'elysia'
import {
  CancelCommandRequestSchema,
  CancelCommandResultSchema,
  CommandIdSchema,
  DuplicateInstanceIdSchema,
  InstanceIdSchema,
  InstanceIdListSchema,
  InternalServerErrorSchema,
  InvalidCommandIdSchema,
  InvalidInstanceIdSchema,
} from '../../components/schemas'
import { XAmzTargetAmazonssmCancelcommandModel } from './model'

export const xAmzTargetAmazonssmCancelcommand = new Elysia()
  .model({
    CancelCommandRequest: CancelCommandRequestSchema,
    CancelCommandResult: CancelCommandResultSchema,
    CommandId: CommandIdSchema,
    DuplicateInstanceId: DuplicateInstanceIdSchema,
    InstanceId: InstanceIdSchema,
    InstanceIdList: InstanceIdListSchema,
    InternalServerError: InternalServerErrorSchema,
    InvalidCommandId: InvalidCommandIdSchema,
    InvalidInstanceId: InvalidInstanceIdSchema,
  })
  .post('/#X-Amz-Target=AmazonSSM.CancelCommand', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetAmazonssmCancelcommandModel.CancelCommandHeaders,
    body: 'CancelCommandRequest',
    response: {
      200: 'CancelCommandResult',
      480: 'InternalServerError',
      481: 'InvalidCommandId',
      482: 'InvalidInstanceId',
      483: 'DuplicateInstanceId',
    },
    detail: {
      tags: [],
      description:
        'Attempts to cancel the command specified by the Command ID. There is no guarantee that the command will be terminated and the underlying process stopped.',
      operationId: 'CancelCommand',
    },
  })
