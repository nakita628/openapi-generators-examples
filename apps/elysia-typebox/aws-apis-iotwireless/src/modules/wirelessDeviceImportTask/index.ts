import { Elysia } from 'elysia'
import {
  AccessDeniedExceptionSchema,
  ConflictExceptionSchema,
  CreationTimeSchema,
  DeleteWirelessDeviceImportTaskResponseSchema,
  DestinationNameSchema,
  DeviceCreationFileSchema,
  DeviceCreationFileListSchema,
  GetWirelessDeviceImportTaskResponseSchema,
  ImportTaskArnSchema,
  ImportTaskIdSchema,
  ImportTaskStatusSchema,
  ImportedWirelessDeviceCountSchema,
  InternalServerExceptionSchema,
  ResourceNotFoundExceptionSchema,
  RoleSchema,
  SidewalkGetStartImportInfoSchema,
  StartWirelessDeviceImportTaskResponseSchema,
  StatusReasonSchema,
  TagSchema,
  TagKeySchema,
  TagValueSchema,
  ThrottlingExceptionSchema,
  UpdateWirelessDeviceImportTaskResponseSchema,
  ValidationExceptionSchema,
} from '../../components/schemas'
import { WirelessDeviceImportTaskModel } from './model'

export const wirelessDeviceImportTask = new Elysia()
  .model({
    AccessDeniedException: AccessDeniedExceptionSchema,
    ConflictException: ConflictExceptionSchema,
    CreationTime: CreationTimeSchema,
    DeleteWirelessDeviceImportTaskResponse: DeleteWirelessDeviceImportTaskResponseSchema,
    DestinationName: DestinationNameSchema,
    DeviceCreationFile: DeviceCreationFileSchema,
    DeviceCreationFileList: DeviceCreationFileListSchema,
    GetWirelessDeviceImportTaskResponse: GetWirelessDeviceImportTaskResponseSchema,
    ImportTaskArn: ImportTaskArnSchema,
    ImportTaskId: ImportTaskIdSchema,
    ImportTaskStatus: ImportTaskStatusSchema,
    ImportedWirelessDeviceCount: ImportedWirelessDeviceCountSchema,
    InternalServerException: InternalServerExceptionSchema,
    ResourceNotFoundException: ResourceNotFoundExceptionSchema,
    Role: RoleSchema,
    SidewalkGetStartImportInfo: SidewalkGetStartImportInfoSchema,
    StartWirelessDeviceImportTaskResponse: StartWirelessDeviceImportTaskResponseSchema,
    StatusReason: StatusReasonSchema,
    Tag: TagSchema,
    TagKey: TagKeySchema,
    TagValue: TagValueSchema,
    ThrottlingException: ThrottlingExceptionSchema,
    UpdateWirelessDeviceImportTaskResponse: UpdateWirelessDeviceImportTaskResponseSchema,
    ValidationException: ValidationExceptionSchema,
  })
  .get('/wireless_device_import_task/:Id', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: WirelessDeviceImportTaskModel.GetWirelessDeviceImportTaskParams,
    headers: WirelessDeviceImportTaskModel.GetWirelessDeviceImportTaskHeaders,
    response: {
      200: 'GetWirelessDeviceImportTaskResponse',
      480: 'ValidationException',
      481: 'AccessDeniedException',
      482: 'ResourceNotFoundException',
      483: 'InternalServerException',
      484: 'ConflictException',
      485: 'ThrottlingException',
    },
    detail: {
      tags: [],
      description:
        'Get information about an import task and count of device onboarding summary information for the import task.',
      operationId: 'GetWirelessDeviceImportTask',
    },
  })
  .delete('/wireless_device_import_task/:Id', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: WirelessDeviceImportTaskModel.DeleteWirelessDeviceImportTaskParams,
    headers: WirelessDeviceImportTaskModel.DeleteWirelessDeviceImportTaskHeaders,
    response: {
      204: 'DeleteWirelessDeviceImportTaskResponse',
      480: 'ValidationException',
      481: 'AccessDeniedException',
      482: 'ResourceNotFoundException',
      483: 'InternalServerException',
      484: 'ConflictException',
      485: 'ThrottlingException',
    },
    detail: {
      tags: [],
      description: 'Delete an import task.',
      operationId: 'DeleteWirelessDeviceImportTask',
    },
  })
  .patch('/wireless_device_import_task/:Id', ({ params, headers, body }) => { throw new Error('Not implemented') }, {
    params: WirelessDeviceImportTaskModel.UpdateWirelessDeviceImportTaskParams,
    headers: WirelessDeviceImportTaskModel.UpdateWirelessDeviceImportTaskHeaders,
    body: WirelessDeviceImportTaskModel.UpdateWirelessDeviceImportTaskBody,
    response: {
      204: 'UpdateWirelessDeviceImportTaskResponse',
      480: 'ValidationException',
      481: 'AccessDeniedException',
      482: 'ResourceNotFoundException',
      483: 'InternalServerException',
      484: 'ConflictException',
      485: 'ThrottlingException',
    },
    detail: {
      tags: [],
      description: 'Update an import task to add more devices to the task.',
      operationId: 'UpdateWirelessDeviceImportTask',
    },
  })
  .post('/wireless_device_import_task', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: WirelessDeviceImportTaskModel.StartWirelessDeviceImportTaskHeaders,
    body: WirelessDeviceImportTaskModel.StartWirelessDeviceImportTaskBody,
    response: {
      201: 'StartWirelessDeviceImportTaskResponse',
      480: 'ValidationException',
      481: 'AccessDeniedException',
      482: 'ResourceNotFoundException',
      483: 'InternalServerException',
      484: 'ConflictException',
      485: 'ThrottlingException',
    },
    detail: {
      tags: [],
      description:
        'Start import task for provisioning Sidewalk devices in bulk using an S3 CSV file.',
      operationId: 'StartWirelessDeviceImportTask',
    },
  })
