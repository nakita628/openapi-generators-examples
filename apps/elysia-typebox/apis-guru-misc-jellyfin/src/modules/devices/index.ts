import { Elysia, t } from 'elysia'
import {
  ClientCapabilitiesSchema,
  CodecProfileSchema,
  CodecTypeSchema,
  ContainerProfileSchema,
  DeviceIdentificationSchema,
  DeviceInfoSchema,
  DeviceInfoQueryResultSchema,
  DeviceOptionsSchema,
  DeviceProfileSchema,
  DirectPlayProfileSchema,
  DlnaProfileTypeSchema,
  EncodingContextSchema,
  GeneralCommandTypeSchema,
  HeaderMatchTypeSchema,
  HttpHeaderInfoSchema,
  ProblemDetailsSchema,
  ProfileConditionSchema,
  ProfileConditionTypeSchema,
  ProfileConditionValueSchema,
  ResponseProfileSchema,
  SubtitleDeliveryMethodSchema,
  SubtitleProfileSchema,
  TranscodeSeekInfoSchema,
  TranscodingProfileSchema,
  XmlAttributeSchema,
} from '../../components/schemas'
import { DevicesModel } from './model'

export const devices = new Elysia()
  .model({
    ClientCapabilities: ClientCapabilitiesSchema,
    CodecProfile: CodecProfileSchema,
    CodecType: CodecTypeSchema,
    ContainerProfile: ContainerProfileSchema,
    DeviceIdentification: DeviceIdentificationSchema,
    DeviceInfo: DeviceInfoSchema,
    DeviceInfoQueryResult: DeviceInfoQueryResultSchema,
    DeviceOptions: DeviceOptionsSchema,
    DeviceProfile: DeviceProfileSchema,
    DirectPlayProfile: DirectPlayProfileSchema,
    DlnaProfileType: DlnaProfileTypeSchema,
    EncodingContext: EncodingContextSchema,
    GeneralCommandType: GeneralCommandTypeSchema,
    HeaderMatchType: HeaderMatchTypeSchema,
    HttpHeaderInfo: HttpHeaderInfoSchema,
    ProblemDetails: ProblemDetailsSchema,
    ProfileCondition: ProfileConditionSchema,
    ProfileConditionType: ProfileConditionTypeSchema,
    ProfileConditionValue: ProfileConditionValueSchema,
    ResponseProfile: ResponseProfileSchema,
    SubtitleDeliveryMethod: SubtitleDeliveryMethodSchema,
    SubtitleProfile: SubtitleProfileSchema,
    TranscodeSeekInfo: TranscodeSeekInfoSchema,
    TranscodingProfile: TranscodingProfileSchema,
    XmlAttribute: XmlAttributeSchema,
  })
  .get('/Devices', ({ query }) => { throw new Error('Not implemented') }, {
    query: DevicesModel.GetDevicesQuery,
    response: { 200: 'DeviceInfoQueryResult', 401: t.Void(), 403: t.Void() },
    detail: {
      tags: ['Devices'],
      summary: 'Get Devices.',
      operationId: 'GetDevices',
      security: [{ CustomAuthentication: [] }],
    },
  })
  .delete('/Devices', ({ query }) => { throw new Error('Not implemented') }, {
    query: DevicesModel.DeleteDeviceQuery,
    response: { 204: t.Void(), 401: t.Void(), 403: t.Void(), 404: 'ProblemDetails' },
    detail: {
      tags: ['Devices'],
      summary: 'Deletes a device.',
      operationId: 'DeleteDevice',
      security: [{ CustomAuthentication: [] }],
    },
  })
  .get('/Devices/Info', ({ query }) => { throw new Error('Not implemented') }, {
    query: DevicesModel.GetDeviceInfoQuery,
    response: { 200: 'DeviceInfo', 401: t.Void(), 403: t.Void(), 404: 'ProblemDetails' },
    detail: {
      tags: ['Devices'],
      summary: 'Get info for a device.',
      operationId: 'GetDeviceInfo',
      security: [{ CustomAuthentication: [] }],
    },
  })
  .get('/Devices/Options', ({ query }) => { throw new Error('Not implemented') }, {
    query: DevicesModel.GetDeviceOptionsQuery,
    response: { 200: 'DeviceOptions', 401: t.Void(), 403: t.Void(), 404: 'ProblemDetails' },
    detail: {
      tags: ['Devices'],
      summary: 'Get options for a device.',
      operationId: 'GetDeviceOptions',
      security: [{ CustomAuthentication: [] }],
    },
  })
  .post('/Devices/Options', ({ query, body }) => { throw new Error('Not implemented') }, {
    query: DevicesModel.UpdateDeviceOptionsQuery,
    body: 'DeviceOptions',
    response: { 204: t.Void(), 401: t.Void(), 403: t.Void(), 404: 'ProblemDetails' },
    detail: {
      tags: ['Devices'],
      summary: 'Update device options.',
      operationId: 'UpdateDeviceOptions',
      security: [{ CustomAuthentication: [] }],
    },
  })
