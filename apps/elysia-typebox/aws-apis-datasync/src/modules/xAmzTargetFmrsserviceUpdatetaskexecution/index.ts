import { Elysia } from 'elysia'
import {
  AtimeSchema,
  BytesPerSecondSchema,
  GidSchema,
  InternalExceptionSchema,
  InvalidRequestExceptionSchema,
  LogLevelSchema,
  MtimeSchema,
  ObjectTagsSchema,
  OptionsSchema,
  OverwriteModeSchema,
  PosixPermissionsSchema,
  PreserveDeletedFilesSchema,
  PreserveDevicesSchema,
  SmbSecurityDescriptorCopyFlagsSchema,
  TaskExecutionArnSchema,
  TaskQueueingSchema,
  TransferModeSchema,
  UidSchema,
  UpdateTaskExecutionRequestSchema,
  UpdateTaskExecutionResponseSchema,
  VerifyModeSchema,
} from '../../components/schemas'
import { XAmzTargetFmrsserviceUpdatetaskexecutionModel } from './model'

export const xAmzTargetFmrsserviceUpdatetaskexecution = new Elysia()
  .model({
    Atime: AtimeSchema,
    BytesPerSecond: BytesPerSecondSchema,
    Gid: GidSchema,
    InternalException: InternalExceptionSchema,
    InvalidRequestException: InvalidRequestExceptionSchema,
    LogLevel: LogLevelSchema,
    Mtime: MtimeSchema,
    ObjectTags: ObjectTagsSchema,
    Options: OptionsSchema,
    OverwriteMode: OverwriteModeSchema,
    PosixPermissions: PosixPermissionsSchema,
    PreserveDeletedFiles: PreserveDeletedFilesSchema,
    PreserveDevices: PreserveDevicesSchema,
    SmbSecurityDescriptorCopyFlags: SmbSecurityDescriptorCopyFlagsSchema,
    TaskExecutionArn: TaskExecutionArnSchema,
    TaskQueueing: TaskQueueingSchema,
    TransferMode: TransferModeSchema,
    Uid: UidSchema,
    UpdateTaskExecutionRequest: UpdateTaskExecutionRequestSchema,
    UpdateTaskExecutionResponse: UpdateTaskExecutionResponseSchema,
    VerifyMode: VerifyModeSchema,
  })
  .post('/#X-Amz-Target=FmrsService.UpdateTaskExecution', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetFmrsserviceUpdatetaskexecutionModel.UpdateTaskExecutionHeaders,
    body: 'UpdateTaskExecutionRequest',
    response: {
      200: 'UpdateTaskExecutionResponse',
      480: 'InvalidRequestException',
      481: 'InternalException',
    },
    detail: {
      tags: [],
      description:
        '<p>Updates execution of a task.</p> <p>You can modify bandwidth throttling for a task execution that is running or queued. For more information, see <a href="https://docs.aws.amazon.com/datasync/latest/userguide/working-with-task-executions.html#adjust-bandwidth-throttling">Adjusting Bandwidth Throttling for a Task Execution</a>.</p> <note> <p>The only <code>Option</code> that can be modified by <code>UpdateTaskExecution</code> is <code> <a href="https://docs.aws.amazon.com/datasync/latest/userguide/API_Options.html#DataSync-Type-Options-BytesPerSecond">BytesPerSecond</a> </code>.</p> </note>',
      operationId: 'UpdateTaskExecution',
    },
  })
