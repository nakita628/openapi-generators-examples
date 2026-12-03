import { Elysia, t } from 'elysia'
import {
  ClientCapabilitiesDtoSchema,
  CodecProfileSchema,
  CodecTypeSchema,
  ContainerProfileSchema,
  DeviceInfoDtoSchema,
  DeviceInfoDtoQueryResultSchema,
  DeviceOptionsDtoSchema,
  DeviceProfileSchema,
  DirectPlayProfileSchema,
  DlnaProfileTypeSchema,
  EncodingContextSchema,
  GeneralCommandTypeSchema,
  MediaStreamProtocolSchema,
  MediaTypeSchema,
  ProblemDetailsSchema,
  ProfileConditionSchema,
  ProfileConditionTypeSchema,
  ProfileConditionValueSchema,
  SubtitleDeliveryMethodSchema,
  SubtitleProfileSchema,
  TranscodeSeekInfoSchema,
  TranscodingProfileSchema,
} from '../../components/schemas'
import { DevicesModel } from './model'

export const devices = new Elysia()
  .model({
    ClientCapabilitiesDto: ClientCapabilitiesDtoSchema,
    CodecProfile: CodecProfileSchema,
    CodecType: CodecTypeSchema,
    ContainerProfile: ContainerProfileSchema,
    DeviceInfoDto: DeviceInfoDtoSchema,
    DeviceInfoDtoQueryResult: DeviceInfoDtoQueryResultSchema,
    DeviceOptionsDto: DeviceOptionsDtoSchema,
    DeviceProfile: DeviceProfileSchema,
    DirectPlayProfile: DirectPlayProfileSchema,
    DlnaProfileType: DlnaProfileTypeSchema,
    EncodingContext: EncodingContextSchema,
    GeneralCommandType: GeneralCommandTypeSchema,
    MediaStreamProtocol: MediaStreamProtocolSchema,
    MediaType: MediaTypeSchema,
    ProblemDetails: ProblemDetailsSchema,
    ProfileCondition: ProfileConditionSchema,
    ProfileConditionType: ProfileConditionTypeSchema,
    ProfileConditionValue: ProfileConditionValueSchema,
    SubtitleDeliveryMethod: SubtitleDeliveryMethodSchema,
    SubtitleProfile: SubtitleProfileSchema,
    TranscodeSeekInfo: TranscodeSeekInfoSchema,
    TranscodingProfile: TranscodingProfileSchema,
  })
  .get('/Devices', ({ query }) => { throw new Error('Not implemented') }, {
    query: DevicesModel.GetDevicesQuery,
    response: { 200: 'DeviceInfoDtoQueryResult', 401: t.Void(), 403: t.Void(), 503: t.Void() },
    detail: {
      tags: ['Device'],
      summary: 'Get Devices.',
      operationId: 'GetDevices',
      security: [{ CustomAuthentication: ['RequiresElevation'] }],
    },
  })
  .delete('/Devices', ({ query }) => { throw new Error('Not implemented') }, {
    query: DevicesModel.DeleteDeviceQuery,
    response: { 204: t.Void(), 400: 'ProblemDetails', 401: t.Void(), 403: t.Void(), 503: t.Void() },
    detail: {
      tags: ['Device'],
      summary: 'Deletes devices.',
      operationId: 'DeleteDevice',
      security: [{ CustomAuthentication: ['RequiresElevation'] }],
    },
  })
  .get('/Devices/Info', ({ query }) => { throw new Error('Not implemented') }, {
    query: DevicesModel.GetDeviceInfoQuery,
    response: {
      200: 'DeviceInfoDto',
      401: t.Void(),
      403: t.Void(),
      404: 'ProblemDetails',
      503: t.Void(),
    },
    detail: {
      tags: ['Device'],
      summary: 'Get info for a device.',
      operationId: 'GetDeviceInfo',
      security: [{ CustomAuthentication: ['RequiresElevation'] }],
    },
  })
  .get('/Devices/Options', ({ query }) => { throw new Error('Not implemented') }, {
    query: DevicesModel.GetDeviceOptionsQuery,
    response: {
      200: 'DeviceOptionsDto',
      401: t.Void(),
      403: t.Void(),
      404: 'ProblemDetails',
      503: t.Void(),
    },
    detail: {
      tags: ['Device'],
      summary: 'Get options for a device.',
      operationId: 'GetDeviceOptions',
      security: [{ CustomAuthentication: ['RequiresElevation'] }],
    },
  })
  .post('/Devices/Options', ({ query, body }) => { throw new Error('Not implemented') }, {
    query: DevicesModel.UpdateDeviceOptionsQuery,
    body: DevicesModel.UpdateDeviceOptionsBody,
    response: { 204: t.Void(), 401: t.Void(), 403: t.Void(), 503: t.Void() },
    detail: {
      tags: ['Device'],
      summary: 'Update device options.',
      operationId: 'UpdateDeviceOptions',
      security: [{ CustomAuthentication: ['RequiresElevation'] }],
    },
  })
