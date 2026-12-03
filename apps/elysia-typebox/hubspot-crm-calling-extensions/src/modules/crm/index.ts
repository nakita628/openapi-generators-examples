import { Elysia, t } from 'elysia'
import {
  ChannelConnectionSettingsPatchRequestSchema,
  ChannelConnectionSettingsRequestSchema,
  ChannelConnectionSettingsResponseSchema,
  CompanyCallerIdSchema,
  CompletedThirdPartyCallRequestSchema,
  CompletedThirdPartyCallResponseSchema,
  ContactCallerIdSchema,
  FormattedPhoneNumberSchema,
  MarkRecordingAsReadyRequestSchema,
  ObjectCoordinatesSchema,
  RecordingSettingsPatchRequestSchema,
  RecordingSettingsRequestSchema,
  RecordingSettingsResponseSchema,
  SettingsPatchRequestSchema,
  SettingsRequestSchema,
  SettingsResponseSchema,
} from '../../components/schemas'
import { CrmModel } from './model'

export const crm = new Elysia()
  .model({
    ChannelConnectionSettingsPatchRequest: ChannelConnectionSettingsPatchRequestSchema,
    ChannelConnectionSettingsRequest: ChannelConnectionSettingsRequestSchema,
    ChannelConnectionSettingsResponse: ChannelConnectionSettingsResponseSchema,
    CompanyCallerId: CompanyCallerIdSchema,
    CompletedThirdPartyCallRequest: CompletedThirdPartyCallRequestSchema,
    CompletedThirdPartyCallResponse: CompletedThirdPartyCallResponseSchema,
    ContactCallerId: ContactCallerIdSchema,
    FormattedPhoneNumber: FormattedPhoneNumberSchema,
    MarkRecordingAsReadyRequest: MarkRecordingAsReadyRequestSchema,
    ObjectCoordinates: ObjectCoordinatesSchema,
    RecordingSettingsPatchRequest: RecordingSettingsPatchRequestSchema,
    RecordingSettingsRequest: RecordingSettingsRequestSchema,
    RecordingSettingsResponse: RecordingSettingsResponseSchema,
    SettingsPatchRequest: SettingsPatchRequestSchema,
    SettingsRequest: SettingsRequestSchema,
    SettingsResponse: SettingsResponseSchema,
  })
  .post('/crm/extensions/calling/2026-09/inbound-call', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'CompletedThirdPartyCallRequest',
    response: { 200: 'CompletedThirdPartyCallResponse', default: t.Void() },
    detail: {
      tags: ['Advanced'],
      summary: 'Submit details of an inbound call to the CRM.',
      description:
        'This endpoint allows you to submit information about an inbound call to the CRM system. The request must include details such as the external call ID, call status, and involved phone numbers. This operation helps in logging and managing inbound call data within the CRM.',
      operationId:
        'post-/crm/extensions/calling/2026-09/inbound-call_/crm/v3/extensions/calling/inbound-call',
      security: [
        { oauth2: ['crm.objects.contacts.highly_sensitive.write.v2'] },
        { oauth2: ['crm.objects.contacts.write'] },
        { oauth2: ['crm.objects.contacts.sensitive.write.v2'] },
        { oauth2: ['crm.schemas.contacts.write'] },
      ],
    },
  })
  .post('/crm/extensions/calling/2026-09/recordings/ready', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'MarkRecordingAsReadyRequest',
    response: { 204: t.Void(), default: t.Void() },
    detail: {
      tags: ['Advanced'],
      summary: 'Mark a call recording as ready for retrieval.',
      description:
        'This endpoint is used to mark a call recording as ready. It requires the engagementId to identify the specific recording.',
      operationId: 'post-/crm/extensions/calling/2026-09/recordings/ready_markAsReady',
      security: [
        { oauth2: ['crm.objects.contacts.highly_sensitive.write.v2'] },
        { oauth2: ['crm.objects.contacts.write'] },
        { oauth2: ['crm.objects.contacts.sensitive.write.v2'] },
        { oauth2: ['crm.schemas.contacts.write'] },
      ],
    },
  })
  .get('/crm/extensions/calling/2026-09/:appId/settings', ({ params }) => { throw new Error('Not implemented') }, {
    params: CrmModel.getCrmExtensionsCalling202609AppIdSettingsGetParams,
    response: { 200: 'SettingsResponse', default: t.Void() },
    detail: {
      tags: ['Basic'],
      summary: 'Retrieve the calling extension settings for a specific app.',
      description:
        'Retrieve the current settings of the calling extension for the specified appId. ',
      operationId: 'get-/crm/extensions/calling/2026-09/{appId}/settings_get',
      security: [{ developer_hapikey: [] }],
    },
  })
  .post('/crm/extensions/calling/2026-09/:appId/settings', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: CrmModel.postCrmExtensionsCalling202609AppIdSettingsCreateParams,
    body: 'SettingsRequest',
    response: { 200: 'SettingsResponse', default: t.Void() },
    detail: {
      tags: ['Basic'],
      summary: 'Create new calling extension settings for a specific app.',
      description:
        'Create new settings for the calling extension associated with the specified appId.',
      operationId: 'post-/crm/extensions/calling/2026-09/{appId}/settings_create',
      security: [{ developer_hapikey: [] }],
    },
  })
  .delete('/crm/extensions/calling/2026-09/:appId/settings', ({ params }) => { throw new Error('Not implemented') }, {
    params: CrmModel.deleteCrmExtensionsCalling202609AppIdSettingsRemoveParams,
    response: { 204: t.Void(), default: t.Void() },
    detail: {
      tags: ['Basic'],
      summary: 'Delete the calling extension settings for a specific app.',
      description:
        'Remove the calling extension settings associated with the specified appId. This action cannot be undone.',
      operationId: 'delete-/crm/extensions/calling/2026-09/{appId}/settings_remove',
      security: [{ developer_hapikey: [] }],
    },
  })
  .patch('/crm/extensions/calling/2026-09/:appId/settings', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: CrmModel.patchCrmExtensionsCalling202609AppIdSettingsUpdateParams,
    body: 'SettingsPatchRequest',
    response: { 200: 'SettingsResponse', default: t.Void() },
    detail: {
      tags: ['Basic'],
      summary: 'Update the calling extension settings for a specific app.',
      description:
        'Modify existing calling extension settings for the specified appId. Only the fields provided in the request will be updated.',
      operationId: 'patch-/crm/extensions/calling/2026-09/{appId}/settings_update',
      security: [{ developer_hapikey: [] }],
    },
  })
  .get('/crm/extensions/calling/2026-09/:appId/settings/channel-connection', ({ params }) => { throw new Error('Not implemented') }, {
    params: CrmModel.getCrmExtensionsCalling202609AppIdSettingsChannelConnectionGetParams,
    response: { 200: 'ChannelConnectionSettingsResponse', default: t.Void() },
    detail: {
      tags: ['Basic'],
      summary: 'Retrieve the channel connection settings for a specific app.',
      description: 'Access the current channel connection settings for the specified app.',
      operationId: 'get-/crm/extensions/calling/2026-09/{appId}/settings/channel-connection_get',
      security: [{ developer_hapikey: [] }],
    },
  })
  .post(
    '/crm/extensions/calling/2026-09/:appId/settings/channel-connection',
    ({ params, body }) => { throw new Error('Not implemented') },
    {
      params: CrmModel.postCrmExtensionsCalling202609AppIdSettingsChannelConnectionCreateParams,
      body: 'ChannelConnectionSettingsRequest',
      response: { 200: 'ChannelConnectionSettingsResponse', default: t.Void() },
      detail: {
        tags: ['Basic'],
        summary: 'Create new channel connection settings for a specific app.',
        description: 'Establish new channel connection settings for the specified app.',
        operationId:
          'post-/crm/extensions/calling/2026-09/{appId}/settings/channel-connection_create',
        security: [{ developer_hapikey: [] }],
      },
    },
  )
  .delete(
    '/crm/extensions/calling/2026-09/:appId/settings/channel-connection',
    ({ params }) => { throw new Error('Not implemented') },
    {
      params: CrmModel.deleteCrmExtensionsCalling202609AppIdSettingsChannelConnectionRemoveParams,
      response: { 204: t.Void(), default: t.Void() },
      detail: {
        tags: ['Basic'],
        summary: 'Remove the channel connection settings for a specific app.',
        description: 'Delete the channel connection settings associated with the specified app.',
        operationId:
          'delete-/crm/extensions/calling/2026-09/{appId}/settings/channel-connection_remove',
        security: [{ developer_hapikey: [] }],
      },
    },
  )
  .patch(
    '/crm/extensions/calling/2026-09/:appId/settings/channel-connection',
    ({ params, body }) => { throw new Error('Not implemented') },
    {
      params: CrmModel.patchCrmExtensionsCalling202609AppIdSettingsChannelConnectionUpdateParams,
      body: 'ChannelConnectionSettingsPatchRequest',
      response: { 200: 'ChannelConnectionSettingsResponse', default: t.Void() },
      detail: {
        tags: ['Basic'],
        summary: 'Update the channel connection settings for a specific app.',
        description: 'Modify the existing channel connection settings for the specified app.',
        operationId:
          'patch-/crm/extensions/calling/2026-09/{appId}/settings/channel-connection_update',
        security: [{ developer_hapikey: [] }],
      },
    },
  )
  .get('/crm/extensions/calling/2026-09/:appId/settings/recording', ({ params }) => { throw new Error('Not implemented') }, {
    params: CrmModel.getCrmExtensionsCalling202609AppIdSettingsRecordingGetParams,
    response: { 200: 'RecordingSettingsResponse', default: t.Void() },
    detail: {
      tags: ['Basic'],
      summary: 'Retrieve recording settings for an app.',
      description:
        'Retrieve the current recording settings for a specific app using the provided app ID.',
      operationId: 'get-/crm/extensions/calling/2026-09/{appId}/settings/recording_get',
      security: [{ developer_hapikey: [] }],
    },
  })
  .post('/crm/extensions/calling/2026-09/:appId/settings/recording', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: CrmModel.postCrmExtensionsCalling202609AppIdSettingsRecordingCreateParams,
    body: 'RecordingSettingsRequest',
    response: { 200: 'RecordingSettingsResponse', default: t.Void() },
    detail: {
      tags: ['Basic'],
      summary: 'Create recording settings for an app.',
      description: 'Create new recording settings for a specific app using the provided app ID.',
      operationId: 'post-/crm/extensions/calling/2026-09/{appId}/settings/recording_create',
      security: [{ developer_hapikey: [] }],
    },
  })
  .patch('/crm/extensions/calling/2026-09/:appId/settings/recording', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: CrmModel.patchCrmExtensionsCalling202609AppIdSettingsRecordingUpdateParams,
    body: 'RecordingSettingsPatchRequest',
    response: { 200: 'RecordingSettingsResponse', default: t.Void() },
    detail: {
      tags: ['Basic'],
      summary: 'Update recording settings for an app.',
      description: 'Update the recording settings for a specific app using the provided app ID.',
      operationId: 'patch-/crm/extensions/calling/2026-09/{appId}/settings/recording_update',
      security: [{ developer_hapikey: [] }],
    },
  })
