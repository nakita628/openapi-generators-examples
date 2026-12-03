import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import {
  PhoneNumberEnableEmergencyRequestSchema,
  PhoneNumberWithVoiceSettingsSchema,
  PhoneNumbersJobSchema,
  PhoneNumbersJobDeletePhoneNumbersRequestSchema,
  PhoneNumbersJobUpdateEmergencySettingsRequestSchema,
  PhoneNumbersJobUpdatePhoneNumbersRequestSchema,
  UpdatePhoneNumberMessagingSettingsRequestSchema,
  UpdatePhoneNumberRequestSchema,
  UpdatePhoneNumberVoiceSettingsRequestSchema,
  CsvDownloadResponseResponse,
  DeletePhoneNumberResponseResponse,
  GenericErrorResponseResponse,
  ListCsvDownloadsResponseResponse,
  ListPhoneNumbersJobsResponseResponse,
  ListPhoneNumbersResponseResponse,
  ListPhoneNumbersWithMessagingSettingsResponseResponse,
  ListPhoneNumbersWithVoiceSettingsResponseResponse,
  PhoneNumberResponseResponse,
  PhoneNumberWithMessagingSettingsResponseResponse,
  PhoneNumberWithVoiceSettingsResponseResponse,
} from '../components'

export const phoneNumbersHandler = new Hono()
  .get(
    '/phone_numbers',
    describeRoute({
      operationId: 'listPhoneNumbers',
      responses: { '200': ListPhoneNumbersResponseResponse, default: GenericErrorResponseResponse },
      summary: 'List phone numbers',
      tags: ['Number Configurations'],
    }),
    validator(
      'query',
      type({
        'page[number]?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1'),
        'page[size]?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1 & number.integer <= 250'),
        'filter[tag]?': 'string',
        'filter[phone_number]?': 'string',
        'filter[status]?':
          "'purchase_pending' | 'purchase_failed' | 'port_pending' | 'active' | 'deleted' | 'port_failed' | 'emergency_only' | 'ported_out' | 'port_out_pending'",
        'filter[voice.connection_name][contains]?': 'string',
        'filter[voice.connection_name][starts_with]?': 'string',
        'filter[voice.connection_name][ends_with]?': 'string',
        'filter[voice.connection_name][eq]?': 'string',
        'filter[usage_payment_method]?': "'pay-per-minute' | 'channel'",
        'filter[billing_group_id]?': 'string',
        'filter[emergency_address_id]?': 'string',
        'filter[customer_reference]?': 'string',
        'sort?': "'purchased_at' | 'phone_number' | 'connection_name' | 'usage_payment_method'",
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/phone_numbers/csv_downloads',
    describeRoute({
      operationId: 'listCsvDownloads',
      responses: { '200': ListCsvDownloadsResponseResponse, default: GenericErrorResponseResponse },
      summary: 'List CSV downloads',
      tags: ['CSV Downloads'],
    }),
    validator(
      'query',
      type({
        'page[number]?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1'),
        'page[size]?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1 & number.integer <= 250'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/phone_numbers/csv_downloads',
    describeRoute({
      operationId: 'createCsvDownload',
      responses: { '200': CsvDownloadResponseResponse, default: GenericErrorResponseResponse },
      summary: 'Create a CSV download',
      tags: ['CSV Downloads'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/phone_numbers/csv_downloads/:id',
    describeRoute({
      operationId: 'retrieveCsvDownload',
      responses: { '200': CsvDownloadResponseResponse, default: GenericErrorResponseResponse },
      summary: 'Retrieve a CSV download',
      tags: ['CSV Downloads'],
    }),
    validator('param', type({ id: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/phone_numbers/inbound_channels',
    describeRoute({
      description:
        'Returns the inbound channels for your account. Inbound channels allows you to use Channel Billing for calls to your Telnyx phone numbers. Please check the Telnyx Support Articles section for full information and examples of how to utilize Channel Billing.',
      operationId: 'listOutboundChannels',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                type({
                  'data?': type({
                    'channels?': type('number.integer').describe(
                      'The current number of concurrent channels set for the account',
                    ),
                    'record_type?': type('string').describe('Identifies the type of the response'),
                  }),
                }),
              ),
            },
          },
          description: 'Inbound Channels Response',
        },
        '401': { description: 'Unauthorized' },
        '404': { description: 'Resource not found' },
        '422': {
          description: 'Unprocessable entity. Check message field in response for details.',
        },
      },
      summary: 'Retrieve your inbound channels',
      tags: ['Inbound Channels'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/phone_numbers/inbound_channels',
    describeRoute({
      description: 'Update the inbound channels for the account',
      operationId: 'updateOutboundChannels',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                type({
                  'data?': type({
                    'channels?': type('number.integer').describe(
                      'The number of channels set for the account',
                    ),
                    'record_type?': type('string').describe('Identifies the type of the response'),
                  }),
                }),
              ),
            },
          },
          description: 'Expected Update response',
        },
        default: {
          content: {
            'application/json': {
              schema: resolver(
                type({
                  'errors?': type(
                    type({
                      code: 'string',
                      'detail?': 'string',
                      'meta?': type({}),
                      'source?': type({
                        'parameter?': type('string').describe(
                          'Indicates which query parameter caused the error.',
                        ),
                        'pointer?': type('string').describe(
                          'JSON pointer (RFC6901) to the offending entity.',
                        ),
                      }),
                      title: 'string',
                    }),
                  ).array(),
                }),
              ),
            },
          },
          description: 'Unexpected error',
        },
      },
      summary: 'Update inbound channels',
      tags: ['Inbound Channels'],
    }),
    validator(
      'json',
      type({
        channels: type('number.integer').describe(
          'The new number of concurrent channels for the account',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/phone_numbers/jobs',
    describeRoute({
      operationId: 'listPhoneNumbersJobs',
      responses: {
        '200': ListPhoneNumbersJobsResponseResponse,
        default: GenericErrorResponseResponse,
      },
      summary: 'Lists the phone numbers jobs',
      tags: ['Number Background Jobs'],
    }),
    validator(
      'query',
      type({
        'filter[type]?': type(
          "'update_emergency_settings' | 'delete_phone_numbers' | 'update_phone_numbers'",
        ).describe('Identifies the type of the background job.'),
        'page[number]?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1'),
        'page[size]?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1 & number.integer <= 250'),
        'sort?': "'created_at'",
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/phone_numbers/jobs/delete_phone_numbers',
    describeRoute({
      description:
        'Creates a new background job to delete a batch of numbers. At most one thousand numbers can be updated per API call.',
      operationId: 'createPhoneNumbersJobDeletePhoneNumbers',
      responses: {
        '202': {
          content: {
            'application/json': { schema: resolver(type({ 'data?': PhoneNumbersJobSchema })) },
          },
          description: 'Phone numbers job delete phone numbers requested.',
        },
        default: GenericErrorResponseResponse,
      },
      summary: 'Delete a batch of numbers',
      tags: ['Number Background Jobs'],
    }),
    validator('json', PhoneNumbersJobDeletePhoneNumbersRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/phone_numbers/jobs/update_emergency_settings',
    describeRoute({
      description:
        'Creates a background job to update the emergency settings of a collection of phone numbers. At most one thousand numbers can be updated per API call.',
      operationId: 'createPhoneNumbersJobUpdateEmergencySettings',
      responses: {
        '202': {
          content: {
            'application/json': { schema: resolver(type({ 'data?': PhoneNumbersJobSchema })) },
          },
          description: 'Phone numbers enable emergency requested.',
        },
        default: GenericErrorResponseResponse,
      },
      summary: 'Update the emergency settings from a batch of numbers',
      tags: ['Number Background Jobs'],
    }),
    validator('json', PhoneNumbersJobUpdateEmergencySettingsRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/phone_numbers/jobs/update_phone_numbers',
    describeRoute({
      description:
        'Creates a new background job to update a batch of numbers. At most one thousand numbers can be updated per API call. At least one of the updateable fields must be submitted.',
      operationId: 'createPhoneNumbersJobUpdatePhoneNumber',
      responses: {
        '202': {
          content: {
            'application/json': { schema: resolver(type({ 'data?': PhoneNumbersJobSchema })) },
          },
          description: 'Phone numbers job update phone numbers requested.',
        },
        default: GenericErrorResponseResponse,
      },
      summary: 'Update a batch of numbers',
      tags: ['Number Background Jobs'],
    }),
    validator('json', PhoneNumbersJobUpdatePhoneNumbersRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/phone_numbers/jobs/:id',
    describeRoute({
      operationId: 'retrievePhoneNumbersJob',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(type({ 'data?': PhoneNumbersJobSchema })) },
          },
          description: 'Phone numbers job details.',
        },
        default: GenericErrorResponseResponse,
      },
      summary: 'Retrieve a phone numbers job',
      tags: ['Number Background Jobs'],
    }),
    validator('param', type({ id: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/phone_numbers/messaging',
    describeRoute({
      operationId: 'listPhoneNumbersWithMessagingSettings',
      responses: {
        '200': ListPhoneNumbersWithMessagingSettingsResponseResponse,
        default: GenericErrorResponseResponse,
      },
      summary: 'List phone numbers with messaging settings',
      tags: ['Number Configurations'],
    }),
    validator(
      'query',
      type({
        'page[number]?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1'),
        'page[size]?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1 & number.integer <= 250'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/phone_numbers/voice',
    describeRoute({
      operationId: 'listPhoneNumbersWithVoiceSettings',
      responses: {
        '200': ListPhoneNumbersWithVoiceSettingsResponseResponse,
        default: GenericErrorResponseResponse,
      },
      summary: 'List phone numbers with voice settings',
      tags: ['Number Configurations'],
    }),
    validator(
      'query',
      type({
        'page[number]?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1'),
        'page[size]?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1 & number.integer <= 250'),
        'filter[phone_number]?': 'string',
        'filter[connection_name][contains]?': 'string',
        'filter[customer_reference]?': 'string',
        'filter[usage_payment_method]?': "'pay-per-minute' | 'channel'",
        'sort?': "'purchased_at' | 'phone_number' | 'connection_name' | 'usage_payment_method'",
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/phone_numbers/:id',
    describeRoute({
      operationId: 'retrievePhoneNumber',
      responses: { '200': PhoneNumberResponseResponse, default: GenericErrorResponseResponse },
      summary: 'Retrieve a phone number',
      tags: ['Number Configurations'],
    }),
    validator('param', type({ id: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/phone_numbers/:id',
    describeRoute({
      operationId: 'deletePhoneNumber',
      responses: {
        '200': DeletePhoneNumberResponseResponse,
        default: GenericErrorResponseResponse,
      },
      summary: 'Delete a phone number',
      tags: ['Number Configurations'],
    }),
    validator('param', type({ id: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/phone_numbers/:id',
    describeRoute({
      operationId: 'updatePhoneNumber',
      responses: { '200': PhoneNumberResponseResponse, default: GenericErrorResponseResponse },
      summary: 'Update a phone number',
      tags: ['Number Configurations'],
    }),
    validator('param', type({ id: 'string' })),
    validator('json', UpdatePhoneNumberRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/phone_numbers/:id/actions/enable_emergency',
    describeRoute({
      operationId: 'enableEmergencyPhoneNumber',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(type({ 'data?': PhoneNumberWithVoiceSettingsSchema })),
            },
          },
          description: 'Phone number emergency enabled.',
        },
        '202': {
          content: {
            'application/json': {
              schema: resolver(type({ 'data?': PhoneNumberWithVoiceSettingsSchema })),
            },
          },
          description: 'Phone number emergency requested.',
        },
        default: GenericErrorResponseResponse,
      },
      summary: 'Enable emergency for a phone number',
      tags: ['Number Configurations'],
    }),
    validator('param', type({ id: 'string' })),
    validator('json', PhoneNumberEnableEmergencyRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/phone_numbers/:id/messaging',
    describeRoute({
      operationId: 'retrievePhoneNumberWithMessagingSettings',
      responses: {
        '200': PhoneNumberWithMessagingSettingsResponseResponse,
        default: GenericErrorResponseResponse,
      },
      summary: 'Retrieve a phone number with messaging settings',
      tags: ['Number Configurations'],
    }),
    validator('param', type({ id: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/phone_numbers/:id/messaging',
    describeRoute({
      operationId: 'updatePhoneNumberWithMessagingSettings',
      responses: {
        '200': PhoneNumberWithMessagingSettingsResponseResponse,
        default: GenericErrorResponseResponse,
      },
      summary: 'Update a phone number with messaging settings',
      tags: ['Number Configurations'],
    }),
    validator('param', type({ id: 'string' })),
    validator('json', UpdatePhoneNumberMessagingSettingsRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/phone_numbers/:id/voice',
    describeRoute({
      operationId: 'retrievePhoneNumberWithVoiceSettings',
      responses: {
        '200': PhoneNumberWithVoiceSettingsResponseResponse,
        default: GenericErrorResponseResponse,
      },
      summary: 'Retrieve a phone number with voice settings',
      tags: ['Number Configurations'],
    }),
    validator('param', type({ id: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/phone_numbers/:id/voice',
    describeRoute({
      operationId: 'updatePhoneNumberWithVoiceSettings',
      responses: {
        '200': PhoneNumberWithVoiceSettingsResponseResponse,
        default: GenericErrorResponseResponse,
      },
      summary: 'Update a phone number with voice settings',
      tags: ['Number Configurations'],
    }),
    validator('param', type({ id: 'string' })),
    validator('json', UpdatePhoneNumberVoiceSettingsRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
