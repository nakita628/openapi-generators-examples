import { Elysia, t } from 'elysia'
import {
  CodecProfileSchema,
  CodecTypeSchema,
  ContainerProfileSchema,
  DeviceIdentificationSchema,
  DeviceProfileSchema,
  DeviceProfileInfoSchema,
  DeviceProfileTypeSchema,
  DirectPlayProfileSchema,
  DlnaProfileTypeSchema,
  EncodingContextSchema,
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
import { DlnaModel } from './model'

export const dlna = new Elysia()
  .model({
    CodecProfile: CodecProfileSchema,
    CodecType: CodecTypeSchema,
    ContainerProfile: ContainerProfileSchema,
    DeviceIdentification: DeviceIdentificationSchema,
    DeviceProfile: DeviceProfileSchema,
    DeviceProfileInfo: DeviceProfileInfoSchema,
    DeviceProfileType: DeviceProfileTypeSchema,
    DirectPlayProfile: DirectPlayProfileSchema,
    DlnaProfileType: DlnaProfileTypeSchema,
    EncodingContext: EncodingContextSchema,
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
  .get('/Dlna/ProfileInfos', () => { throw new Error('Not implemented') }, {
    response: { 200: DlnaModel.GetProfileInfosResponse200, 401: t.Void(), 403: t.Void() },
    detail: {
      tags: ['Dlna'],
      summary: 'Get profile infos.',
      operationId: 'GetProfileInfos',
      security: [{ CustomAuthentication: [] }],
    },
  })
  .post('/Dlna/Profiles', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'DeviceProfile',
    response: { 204: t.Void(), 401: t.Void(), 403: t.Void() },
    detail: {
      tags: ['Dlna'],
      summary: 'Creates a profile.',
      operationId: 'CreateProfile',
      security: [{ CustomAuthentication: [] }],
    },
  })
  .get('/Dlna/Profiles/Default', () => { throw new Error('Not implemented') }, {
    response: { 200: 'DeviceProfile', 401: t.Void(), 403: t.Void() },
    detail: {
      tags: ['Dlna'],
      summary: 'Gets the default profile.',
      operationId: 'GetDefaultProfile',
      security: [{ CustomAuthentication: [] }],
    },
  })
  .get('/Dlna/Profiles/:profileId', ({ params }) => { throw new Error('Not implemented') }, {
    params: DlnaModel.GetProfileParams,
    response: { 200: 'DeviceProfile', 401: t.Void(), 403: t.Void(), 404: 'ProblemDetails' },
    detail: {
      tags: ['Dlna'],
      summary: 'Gets a single profile.',
      operationId: 'GetProfile',
      security: [{ CustomAuthentication: [] }],
    },
  })
  .post('/Dlna/Profiles/:profileId', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: DlnaModel.UpdateProfileParams,
    body: 'DeviceProfile',
    response: { 204: t.Void(), 401: t.Void(), 403: t.Void(), 404: 'ProblemDetails' },
    detail: {
      tags: ['Dlna'],
      summary: 'Updates a profile.',
      operationId: 'UpdateProfile',
      security: [{ CustomAuthentication: [] }],
    },
  })
  .delete('/Dlna/Profiles/:profileId', ({ params }) => { throw new Error('Not implemented') }, {
    params: DlnaModel.DeleteProfileParams,
    response: { 204: t.Void(), 401: t.Void(), 403: t.Void(), 404: 'ProblemDetails' },
    detail: {
      tags: ['Dlna'],
      summary: 'Deletes a profile.',
      operationId: 'DeleteProfile',
      security: [{ CustomAuthentication: [] }],
    },
  })
  .get('/Dlna/icons/:fileName', ({ params }) => { throw new Error('Not implemented') }, {
    params: DlnaModel.GetIconParams,
    response: { 200: t.Void(), 404: 'ProblemDetails', 503: t.Void() },
    detail: { tags: ['DlnaServer'], summary: 'Gets a server icon.', operationId: 'GetIcon' },
  })
  .get('/Dlna/:serverId/ConnectionManager', ({ params }) => { throw new Error('Not implemented') }, {
    params: DlnaModel.GetConnectionManagerParams,
    response: { 200: t.Void(), 503: t.Void() },
    detail: {
      tags: ['DlnaServer'],
      summary: 'Gets Dlna media receiver registrar xml.',
      operationId: 'GetConnectionManager',
    },
  })
  .get('/Dlna/:serverId/ConnectionManager/ConnectionManager', ({ params }) => { throw new Error('Not implemented') }, {
    params: DlnaModel.GetConnectionManager_2Params,
    response: { 200: t.Void(), 503: t.Void() },
    detail: {
      tags: ['DlnaServer'],
      summary: 'Gets Dlna media receiver registrar xml.',
      operationId: 'GetConnectionManager_2',
    },
  })
  .get('/Dlna/:serverId/ConnectionManager/ConnectionManager.xml', ({ params }) => { throw new Error('Not implemented') }, {
    params: DlnaModel.GetConnectionManager_3Params,
    response: { 200: t.Void(), 503: t.Void() },
    detail: {
      tags: ['DlnaServer'],
      summary: 'Gets Dlna media receiver registrar xml.',
      operationId: 'GetConnectionManager_3',
    },
  })
  .post('/Dlna/:serverId/ConnectionManager/Control', ({ params }) => { throw new Error('Not implemented') }, {
    params: DlnaModel.ProcessConnectionManagerControlRequestParams,
    response: { 200: t.Void(), 503: t.Void() },
    detail: {
      tags: ['DlnaServer'],
      summary: 'Process a connection manager control request.',
      operationId: 'ProcessConnectionManagerControlRequest',
    },
  })
  .get('/Dlna/:serverId/ContentDirectory', ({ params }) => { throw new Error('Not implemented') }, {
    params: DlnaModel.GetContentDirectoryParams,
    response: { 200: t.Void(), 503: t.Void() },
    detail: {
      tags: ['DlnaServer'],
      summary: 'Gets Dlna content directory xml.',
      operationId: 'GetContentDirectory',
    },
  })
  .get('/Dlna/:serverId/ContentDirectory/ContentDirectory', ({ params }) => { throw new Error('Not implemented') }, {
    params: DlnaModel.GetContentDirectory_2Params,
    response: { 200: t.Void(), 503: t.Void() },
    detail: {
      tags: ['DlnaServer'],
      summary: 'Gets Dlna content directory xml.',
      operationId: 'GetContentDirectory_2',
    },
  })
  .get('/Dlna/:serverId/ContentDirectory/ContentDirectory.xml', ({ params }) => { throw new Error('Not implemented') }, {
    params: DlnaModel.GetContentDirectory_3Params,
    response: { 200: t.Void(), 503: t.Void() },
    detail: {
      tags: ['DlnaServer'],
      summary: 'Gets Dlna content directory xml.',
      operationId: 'GetContentDirectory_3',
    },
  })
  .post('/Dlna/:serverId/ContentDirectory/Control', ({ params }) => { throw new Error('Not implemented') }, {
    params: DlnaModel.ProcessContentDirectoryControlRequestParams,
    response: { 200: t.Void(), 503: t.Void() },
    detail: {
      tags: ['DlnaServer'],
      summary: 'Process a content directory control request.',
      operationId: 'ProcessContentDirectoryControlRequest',
    },
  })
  .get('/Dlna/:serverId/MediaReceiverRegistrar', ({ params }) => { throw new Error('Not implemented') }, {
    params: DlnaModel.GetMediaReceiverRegistrarParams,
    response: { 200: t.Void(), 503: t.Void() },
    detail: {
      tags: ['DlnaServer'],
      summary: 'Gets Dlna media receiver registrar xml.',
      operationId: 'GetMediaReceiverRegistrar',
    },
  })
  .post('/Dlna/:serverId/MediaReceiverRegistrar/Control', ({ params }) => { throw new Error('Not implemented') }, {
    params: DlnaModel.ProcessMediaReceiverRegistrarControlRequestParams,
    response: { 200: t.Void(), 503: t.Void() },
    detail: {
      tags: ['DlnaServer'],
      summary: 'Process a media receiver registrar control request.',
      operationId: 'ProcessMediaReceiverRegistrarControlRequest',
    },
  })
  .get('/Dlna/:serverId/MediaReceiverRegistrar/MediaReceiverRegistrar', ({ params }) => { throw new Error('Not implemented') }, {
    params: DlnaModel.GetMediaReceiverRegistrar_2Params,
    response: { 200: t.Void(), 503: t.Void() },
    detail: {
      tags: ['DlnaServer'],
      summary: 'Gets Dlna media receiver registrar xml.',
      operationId: 'GetMediaReceiverRegistrar_2',
    },
  })
  .get('/Dlna/:serverId/MediaReceiverRegistrar/MediaReceiverRegistrar.xml', ({ params }) => { throw new Error('Not implemented') }, {
    params: DlnaModel.GetMediaReceiverRegistrar_3Params,
    response: { 200: t.Void(), 503: t.Void() },
    detail: {
      tags: ['DlnaServer'],
      summary: 'Gets Dlna media receiver registrar xml.',
      operationId: 'GetMediaReceiverRegistrar_3',
    },
  })
  .get('/Dlna/:serverId/description', ({ params }) => { throw new Error('Not implemented') }, {
    params: DlnaModel.GetDescriptionXmlParams,
    response: { 200: t.Void(), 503: t.Void() },
    detail: {
      tags: ['DlnaServer'],
      summary: 'Get Description Xml.',
      operationId: 'GetDescriptionXml',
    },
  })
  .get('/Dlna/:serverId/description.xml', ({ params }) => { throw new Error('Not implemented') }, {
    params: DlnaModel.GetDescriptionXml_2Params,
    response: { 200: t.Void(), 503: t.Void() },
    detail: {
      tags: ['DlnaServer'],
      summary: 'Get Description Xml.',
      operationId: 'GetDescriptionXml_2',
    },
  })
  .get('/Dlna/:serverId/icons/:fileName', ({ params }) => { throw new Error('Not implemented') }, {
    params: DlnaModel.GetIconIdParams,
    response: { 200: t.Void(), 404: 'ProblemDetails', 503: t.Void() },
    detail: { tags: ['DlnaServer'], summary: 'Gets a server icon.', operationId: 'GetIconId' },
  })
