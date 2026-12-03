import { Elysia, t } from 'elysia'
import {
  CallForwardingSchema,
  CallRecordingSchema,
  CnamListingSchema,
  CsvDownloadSchema,
  EmergencySettingsSchema,
  ErrorSchema,
  ErrorsSchema,
  IntIdSchema,
  MediaFeaturesSchema,
  MessagingFeatureSetSchema,
  NumberHealthMetricsSchema,
  PaginationMetaSchema,
  PhoneNumberDeletedDetailedSchema,
  PhoneNumberDetailedSchema,
  PhoneNumberEnableEmergencyRequestSchema,
  PhoneNumberWithMessagingSettingsSchema,
  PhoneNumberWithVoiceSettingsSchema,
  PhoneNumbersJobSchema,
  PhoneNumbersJobDeletePhoneNumbersRequestSchema,
  PhoneNumbersJobFailedOperationSchema,
  PhoneNumbersJobPendingOperationSchema,
  PhoneNumbersJobSuccessfulOperationSchema,
  PhoneNumbersJobUpdateEmergencySettingsRequestSchema,
  PhoneNumbersJobUpdatePhoneNumbersRequestSchema,
  UpdatePhoneNumberMessagingSettingsRequestSchema,
  UpdatePhoneNumberRequestSchema,
  UpdatePhoneNumberVoiceSettingsRequestSchema,
} from '../../components/schemas'
import { PhoneNumbersModel } from './model'

export const phoneNumbers = new Elysia()
  .model({
    CallForwarding: CallForwardingSchema,
    CallRecording: CallRecordingSchema,
    CnamListing: CnamListingSchema,
    CsvDownload: CsvDownloadSchema,
    EmergencySettings: EmergencySettingsSchema,
    Error: ErrorSchema,
    Errors: ErrorsSchema,
    IntId: IntIdSchema,
    MediaFeatures: MediaFeaturesSchema,
    MessagingFeatureSet: MessagingFeatureSetSchema,
    NumberHealthMetrics: NumberHealthMetricsSchema,
    PaginationMeta: PaginationMetaSchema,
    PhoneNumberDeletedDetailed: PhoneNumberDeletedDetailedSchema,
    PhoneNumberDetailed: PhoneNumberDetailedSchema,
    PhoneNumberEnableEmergencyRequest: PhoneNumberEnableEmergencyRequestSchema,
    PhoneNumberWithMessagingSettings: PhoneNumberWithMessagingSettingsSchema,
    PhoneNumberWithVoiceSettings: PhoneNumberWithVoiceSettingsSchema,
    PhoneNumbersJob: PhoneNumbersJobSchema,
    PhoneNumbersJobDeletePhoneNumbersRequest: PhoneNumbersJobDeletePhoneNumbersRequestSchema,
    PhoneNumbersJobFailedOperation: PhoneNumbersJobFailedOperationSchema,
    PhoneNumbersJobPendingOperation: PhoneNumbersJobPendingOperationSchema,
    PhoneNumbersJobSuccessfulOperation: PhoneNumbersJobSuccessfulOperationSchema,
    PhoneNumbersJobUpdateEmergencySettingsRequest:
      PhoneNumbersJobUpdateEmergencySettingsRequestSchema,
    PhoneNumbersJobUpdatePhoneNumbersRequest: PhoneNumbersJobUpdatePhoneNumbersRequestSchema,
    UpdatePhoneNumberMessagingSettingsRequest: UpdatePhoneNumberMessagingSettingsRequestSchema,
    UpdatePhoneNumberRequest: UpdatePhoneNumberRequestSchema,
    UpdatePhoneNumberVoiceSettingsRequest: UpdatePhoneNumberVoiceSettingsRequestSchema,
  })
  .get('/phone_numbers', ({ query }) => { throw new Error('Not implemented') }, {
    query: PhoneNumbersModel.listPhoneNumbersQuery,
    response: { 200: PhoneNumbersModel.listPhoneNumbersResponse200, default: 'Errors' },
    detail: {
      tags: ['Number Configurations'],
      summary: 'List phone numbers',
      operationId: 'listPhoneNumbers',
    },
  })
  .get('/phone_numbers/csv_downloads', ({ query }) => { throw new Error('Not implemented') }, {
    query: PhoneNumbersModel.listCsvDownloadsQuery,
    response: { 200: PhoneNumbersModel.listCsvDownloadsResponse200, default: 'Errors' },
    detail: {
      tags: ['CSV Downloads'],
      summary: 'List CSV downloads',
      operationId: 'listCsvDownloads',
    },
  })
  .post('/phone_numbers/csv_downloads', () => { throw new Error('Not implemented') }, {
    response: { 200: PhoneNumbersModel.createCsvDownloadResponse200, default: 'Errors' },
    detail: {
      tags: ['CSV Downloads'],
      summary: 'Create a CSV download',
      operationId: 'createCsvDownload',
    },
  })
  .get('/phone_numbers/csv_downloads/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: PhoneNumbersModel.retrieveCsvDownloadParams,
    response: { 200: PhoneNumbersModel.retrieveCsvDownloadResponse200, default: 'Errors' },
    detail: {
      tags: ['CSV Downloads'],
      summary: 'Retrieve a CSV download',
      operationId: 'retrieveCsvDownload',
    },
  })
  .get('/phone_numbers/inbound_channels', () => { throw new Error('Not implemented') }, {
    response: {
      200: PhoneNumbersModel.listOutboundChannelsResponse200,
      401: t.Void(),
      404: t.Void(),
      422: t.Void(),
    },
    detail: {
      tags: ['Inbound Channels'],
      summary: 'Retrieve your inbound channels',
      description:
        'Returns the inbound channels for your account. Inbound channels allows you to use Channel Billing for calls to your Telnyx phone numbers. Please check the Telnyx Support Articles section for full information and examples of how to utilize Channel Billing.',
      operationId: 'listOutboundChannels',
    },
  })
  .patch('/phone_numbers/inbound_channels', ({ body }) => { throw new Error('Not implemented') }, {
    body: PhoneNumbersModel.updateOutboundChannelsBody,
    response: {
      200: PhoneNumbersModel.updateOutboundChannelsResponse200,
      default: PhoneNumbersModel.updateOutboundChannelsResponsedefault,
    },
    detail: {
      tags: ['Inbound Channels'],
      summary: 'Update inbound channels',
      description: 'Update the inbound channels for the account',
      operationId: 'updateOutboundChannels',
    },
  })
  .get('/phone_numbers/jobs', ({ query }) => { throw new Error('Not implemented') }, {
    query: PhoneNumbersModel.listPhoneNumbersJobsQuery,
    response: { 200: PhoneNumbersModel.listPhoneNumbersJobsResponse200, default: 'Errors' },
    detail: {
      tags: ['Number Background Jobs'],
      summary: 'Lists the phone numbers jobs',
      operationId: 'listPhoneNumbersJobs',
    },
  })
  .post('/phone_numbers/jobs/delete_phone_numbers', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'PhoneNumbersJobDeletePhoneNumbersRequest',
    response: {
      202: PhoneNumbersModel.createPhoneNumbersJobDeletePhoneNumbersResponse202,
      default: 'Errors',
    },
    detail: {
      tags: ['Number Background Jobs'],
      summary: 'Delete a batch of numbers',
      description:
        'Creates a new background job to delete a batch of numbers. At most one thousand numbers can be updated per API call.',
      operationId: 'createPhoneNumbersJobDeletePhoneNumbers',
    },
  })
  .post('/phone_numbers/jobs/update_emergency_settings', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'PhoneNumbersJobUpdateEmergencySettingsRequest',
    response: {
      202: PhoneNumbersModel.createPhoneNumbersJobUpdateEmergencySettingsResponse202,
      default: 'Errors',
    },
    detail: {
      tags: ['Number Background Jobs'],
      summary: 'Update the emergency settings from a batch of numbers',
      description:
        'Creates a background job to update the emergency settings of a collection of phone numbers. At most one thousand numbers can be updated per API call.',
      operationId: 'createPhoneNumbersJobUpdateEmergencySettings',
    },
  })
  .post('/phone_numbers/jobs/update_phone_numbers', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'PhoneNumbersJobUpdatePhoneNumbersRequest',
    response: {
      202: PhoneNumbersModel.createPhoneNumbersJobUpdatePhoneNumberResponse202,
      default: 'Errors',
    },
    detail: {
      tags: ['Number Background Jobs'],
      summary: 'Update a batch of numbers',
      description:
        'Creates a new background job to update a batch of numbers. At most one thousand numbers can be updated per API call. At least one of the updateable fields must be submitted.',
      operationId: 'createPhoneNumbersJobUpdatePhoneNumber',
    },
  })
  .get('/phone_numbers/jobs/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: PhoneNumbersModel.retrievePhoneNumbersJobParams,
    response: { 200: PhoneNumbersModel.retrievePhoneNumbersJobResponse200, default: 'Errors' },
    detail: {
      tags: ['Number Background Jobs'],
      summary: 'Retrieve a phone numbers job',
      operationId: 'retrievePhoneNumbersJob',
    },
  })
  .get('/phone_numbers/messaging', ({ query }) => { throw new Error('Not implemented') }, {
    query: PhoneNumbersModel.listPhoneNumbersWithMessagingSettingsQuery,
    response: {
      200: PhoneNumbersModel.listPhoneNumbersWithMessagingSettingsResponse200,
      default: 'Errors',
    },
    detail: {
      tags: ['Number Configurations'],
      summary: 'List phone numbers with messaging settings',
      operationId: 'listPhoneNumbersWithMessagingSettings',
    },
  })
  .get('/phone_numbers/voice', ({ query }) => { throw new Error('Not implemented') }, {
    query: PhoneNumbersModel.listPhoneNumbersWithVoiceSettingsQuery,
    response: {
      200: PhoneNumbersModel.listPhoneNumbersWithVoiceSettingsResponse200,
      default: 'Errors',
    },
    detail: {
      tags: ['Number Configurations'],
      summary: 'List phone numbers with voice settings',
      operationId: 'listPhoneNumbersWithVoiceSettings',
    },
  })
  .get('/phone_numbers/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: PhoneNumbersModel.retrievePhoneNumberParams,
    response: { 200: PhoneNumbersModel.retrievePhoneNumberResponse200, default: 'Errors' },
    detail: {
      tags: ['Number Configurations'],
      summary: 'Retrieve a phone number',
      operationId: 'retrievePhoneNumber',
    },
  })
  .delete('/phone_numbers/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: PhoneNumbersModel.deletePhoneNumberParams,
    response: { 200: PhoneNumbersModel.deletePhoneNumberResponse200, default: 'Errors' },
    detail: {
      tags: ['Number Configurations'],
      summary: 'Delete a phone number',
      operationId: 'deletePhoneNumber',
    },
  })
  .patch('/phone_numbers/:id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: PhoneNumbersModel.updatePhoneNumberParams,
    body: 'UpdatePhoneNumberRequest',
    response: { 200: PhoneNumbersModel.updatePhoneNumberResponse200, default: 'Errors' },
    detail: {
      tags: ['Number Configurations'],
      summary: 'Update a phone number',
      operationId: 'updatePhoneNumber',
    },
  })
  .post('/phone_numbers/:id/actions/enable_emergency', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: PhoneNumbersModel.enableEmergencyPhoneNumberParams,
    body: 'PhoneNumberEnableEmergencyRequest',
    response: {
      200: PhoneNumbersModel.enableEmergencyPhoneNumberResponse200,
      202: PhoneNumbersModel.enableEmergencyPhoneNumberResponse202,
      default: 'Errors',
    },
    detail: {
      tags: ['Number Configurations'],
      summary: 'Enable emergency for a phone number',
      operationId: 'enableEmergencyPhoneNumber',
    },
  })
  .get('/phone_numbers/:id/messaging', ({ params }) => { throw new Error('Not implemented') }, {
    params: PhoneNumbersModel.retrievePhoneNumberWithMessagingSettingsParams,
    response: {
      200: PhoneNumbersModel.retrievePhoneNumberWithMessagingSettingsResponse200,
      default: 'Errors',
    },
    detail: {
      tags: ['Number Configurations'],
      summary: 'Retrieve a phone number with messaging settings',
      operationId: 'retrievePhoneNumberWithMessagingSettings',
    },
  })
  .patch('/phone_numbers/:id/messaging', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: PhoneNumbersModel.updatePhoneNumberWithMessagingSettingsParams,
    body: 'UpdatePhoneNumberMessagingSettingsRequest',
    response: {
      200: PhoneNumbersModel.updatePhoneNumberWithMessagingSettingsResponse200,
      default: 'Errors',
    },
    detail: {
      tags: ['Number Configurations'],
      summary: 'Update a phone number with messaging settings',
      operationId: 'updatePhoneNumberWithMessagingSettings',
    },
  })
  .get('/phone_numbers/:id/voice', ({ params }) => { throw new Error('Not implemented') }, {
    params: PhoneNumbersModel.retrievePhoneNumberWithVoiceSettingsParams,
    response: {
      200: PhoneNumbersModel.retrievePhoneNumberWithVoiceSettingsResponse200,
      default: 'Errors',
    },
    detail: {
      tags: ['Number Configurations'],
      summary: 'Retrieve a phone number with voice settings',
      operationId: 'retrievePhoneNumberWithVoiceSettings',
    },
  })
  .patch('/phone_numbers/:id/voice', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: PhoneNumbersModel.updatePhoneNumberWithVoiceSettingsParams,
    body: 'UpdatePhoneNumberVoiceSettingsRequest',
    response: {
      200: PhoneNumbersModel.updatePhoneNumberWithVoiceSettingsResponse200,
      default: 'Errors',
    },
    detail: {
      tags: ['Number Configurations'],
      summary: 'Update a phone number with voice settings',
      operationId: 'updatePhoneNumberWithVoiceSettings',
    },
  })
