import { Elysia } from 'elysia'
import {
  AccessDeniedExceptionSchema,
  ConflictExceptionSchema,
  DestinationNameSchema,
  ImportedSidewalkDeviceSchema,
  ImportedWirelessDeviceSchema,
  ImportedWirelessDeviceListSchema,
  InternalServerExceptionSchema,
  LastUpdateTimeSchema,
  ListDevicesForWirelessDeviceImportTaskResponseSchema,
  NextTokenSchema,
  OnboardStatusSchema,
  OnboardStatusReasonSchema,
  ResourceNotFoundExceptionSchema,
  SidewalkManufacturingSnSchema,
  ThrottlingExceptionSchema,
  ValidationExceptionSchema,
} from '../../components/schemas'
import { WirelessDeviceImportTaskIdModel } from './model'

export const wirelessDeviceImportTaskId = new Elysia()
  .model({
    AccessDeniedException: AccessDeniedExceptionSchema,
    ConflictException: ConflictExceptionSchema,
    DestinationName: DestinationNameSchema,
    ImportedSidewalkDevice: ImportedSidewalkDeviceSchema,
    ImportedWirelessDevice: ImportedWirelessDeviceSchema,
    ImportedWirelessDeviceList: ImportedWirelessDeviceListSchema,
    InternalServerException: InternalServerExceptionSchema,
    LastUpdateTime: LastUpdateTimeSchema,
    ListDevicesForWirelessDeviceImportTaskResponse:
      ListDevicesForWirelessDeviceImportTaskResponseSchema,
    NextToken: NextTokenSchema,
    OnboardStatus: OnboardStatusSchema,
    OnboardStatusReason: OnboardStatusReasonSchema,
    ResourceNotFoundException: ResourceNotFoundExceptionSchema,
    SidewalkManufacturingSn: SidewalkManufacturingSnSchema,
    ThrottlingException: ThrottlingExceptionSchema,
    ValidationException: ValidationExceptionSchema,
  })
  .get('/wireless_device_import_task#id', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: WirelessDeviceImportTaskIdModel.ListDevicesForWirelessDeviceImportTaskQuery,
    headers: WirelessDeviceImportTaskIdModel.ListDevicesForWirelessDeviceImportTaskHeaders,
    response: {
      200: 'ListDevicesForWirelessDeviceImportTaskResponse',
      480: 'ValidationException',
      481: 'AccessDeniedException',
      482: 'ResourceNotFoundException',
      483: 'InternalServerException',
      484: 'ConflictException',
      485: 'ThrottlingException',
    },
    detail: {
      tags: [],
      description: 'List the Sidewalk devices in an import task and their onboarding status.',
      operationId: 'ListDevicesForWirelessDeviceImportTask',
    },
  })
