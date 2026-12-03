import { Elysia } from 'elysia'
import {
  AccessDeniedExceptionSchema,
  ConflictExceptionSchema,
  ImportTaskArnSchema,
  ImportTaskIdSchema,
  InternalServerExceptionSchema,
  ResourceNotFoundExceptionSchema,
  SidewalkManufacturingSnSchema,
  StartSingleWirelessDeviceImportTaskResponseSchema,
  TagSchema,
  TagKeySchema,
  TagValueSchema,
  ThrottlingExceptionSchema,
  ValidationExceptionSchema,
} from '../../components/schemas'
import { WirelessSingleDeviceImportTaskModel } from './model'

export const wirelessSingleDeviceImportTask = new Elysia()
  .model({
    AccessDeniedException: AccessDeniedExceptionSchema,
    ConflictException: ConflictExceptionSchema,
    ImportTaskArn: ImportTaskArnSchema,
    ImportTaskId: ImportTaskIdSchema,
    InternalServerException: InternalServerExceptionSchema,
    ResourceNotFoundException: ResourceNotFoundExceptionSchema,
    SidewalkManufacturingSn: SidewalkManufacturingSnSchema,
    StartSingleWirelessDeviceImportTaskResponse: StartSingleWirelessDeviceImportTaskResponseSchema,
    Tag: TagSchema,
    TagKey: TagKeySchema,
    TagValue: TagValueSchema,
    ThrottlingException: ThrottlingExceptionSchema,
    ValidationException: ValidationExceptionSchema,
  })
  .post('/wireless_single_device_import_task', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: WirelessSingleDeviceImportTaskModel.StartSingleWirelessDeviceImportTaskHeaders,
    body: WirelessSingleDeviceImportTaskModel.StartSingleWirelessDeviceImportTaskBody,
    response: {
      201: 'StartSingleWirelessDeviceImportTaskResponse',
      480: 'ValidationException',
      481: 'AccessDeniedException',
      482: 'ResourceNotFoundException',
      483: 'InternalServerException',
      484: 'ConflictException',
      485: 'ThrottlingException',
    },
    detail: {
      tags: [],
      description: 'Start import task for a single wireless device.',
      operationId: 'StartSingleWirelessDeviceImportTask',
    },
  })
