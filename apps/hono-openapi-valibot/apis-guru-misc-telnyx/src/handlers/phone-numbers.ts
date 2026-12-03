import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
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
      v.object({
        'page[number]': v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(1),
            ),
            '1',
          ),
          v.metadata({ default: 1 }),
        ),
        'page[size]': v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1, maximum: 250 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(1),
              v.maxValue(250),
            ),
            '20',
          ),
          v.metadata({ default: 20 }),
        ),
        'filter[tag]': v.optional(v.string()),
        'filter[phone_number]': v.optional(v.string()),
        'filter[status]': v.optional(
          v.pipe(
            v.picklist([
              'purchase_pending',
              'purchase_failed',
              'port_pending',
              'active',
              'deleted',
              'port_failed',
              'emergency_only',
              'ported_out',
              'port_out_pending',
            ]),
            v.metadata({ examples: ['active'] }),
          ),
        ),
        'filter[voice.connection_name][contains]': v.optional(
          v.pipe(v.string(), v.metadata({ examples: ['test'] })),
        ),
        'filter[voice.connection_name][starts_with]': v.optional(
          v.pipe(v.string(), v.metadata({ examples: ['test'] })),
        ),
        'filter[voice.connection_name][ends_with]': v.optional(
          v.pipe(v.string(), v.metadata({ examples: ['test'] })),
        ),
        'filter[voice.connection_name][eq]': v.optional(
          v.pipe(v.string(), v.metadata({ examples: ['test'] })),
        ),
        'filter[usage_payment_method]': v.optional(
          v.pipe(v.picklist(['pay-per-minute', 'channel']), v.metadata({ examples: ['channel'] })),
        ),
        'filter[billing_group_id]': v.optional(
          v.pipe(v.string(), v.metadata({ examples: ['62e4bf2e-c278-4282-b524-488d9c9c43b2'] })),
        ),
        'filter[emergency_address_id]': v.optional(
          v.pipe(v.string(), v.metadata({ examples: ['9102160989215728032'] })),
        ),
        'filter[customer_reference]': v.optional(v.string()),
        sort: v.optional(
          v.pipe(
            v.picklist(['purchased_at', 'phone_number', 'connection_name', 'usage_payment_method']),
            v.metadata({ examples: ['connection_name'] }),
          ),
        ),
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
      v.object({
        'page[number]': v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(1),
            ),
            '1',
          ),
          v.metadata({ default: 1 }),
        ),
        'page[size]': v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1, maximum: 250 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(1),
              v.maxValue(250),
            ),
            '20',
          ),
          v.metadata({ default: 20 }),
        ),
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
    validator('param', v.object({ id: v.string() })),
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
                v.partial(
                  v.object({
                    data: v.partial(
                      v.object({
                        channels: v.pipe(
                          v.pipe(v.number(), v.integer()),
                          v.description(
                            'The current number of concurrent channels set for the account',
                          ),
                          v.metadata({ examples: [7] }),
                        ),
                        record_type: v.pipe(
                          v.string(),
                          v.description('Identifies the type of the response'),
                          v.metadata({ examples: ['inbound_channels'] }),
                        ),
                      }),
                    ),
                  }),
                ),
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
                v.partial(
                  v.object({
                    data: v.partial(
                      v.object({
                        channels: v.pipe(
                          v.pipe(v.number(), v.integer()),
                          v.description('The number of channels set for the account'),
                          v.metadata({ examples: [7] }),
                        ),
                        record_type: v.pipe(
                          v.string(),
                          v.description('Identifies the type of the response'),
                          v.metadata({ examples: ['inbound_channels'] }),
                        ),
                      }),
                    ),
                  }),
                ),
              ),
            },
          },
          description: 'Expected Update response',
        },
        default: {
          content: {
            'application/json': {
              schema: resolver(
                v.partial(
                  v.object({
                    errors: v.array(
                      v.object({
                        code: v.string(),
                        detail: v.optional(v.string()),
                        meta: v.optional(v.object({})),
                        source: v.optional(
                          v.partial(
                            v.object({
                              parameter: v.pipe(
                                v.string(),
                                v.description('Indicates which query parameter caused the error.'),
                              ),
                              pointer: v.pipe(
                                v.string(),
                                v.description('JSON pointer (RFC6901) to the offending entity.'),
                              ),
                            }),
                          ),
                        ),
                        title: v.string(),
                      }),
                    ),
                  }),
                ),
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
      v.object({
        channels: v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description('The new number of concurrent channels for the account'),
          v.metadata({ examples: [7] }),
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
      v.object({
        'filter[type]': v.optional(
          v.pipe(
            v.picklist([
              'update_emergency_settings',
              'delete_phone_numbers',
              'update_phone_numbers',
            ]),
            v.description('Identifies the type of the background job.'),
            v.metadata({ examples: ['update_emergency_settings'] }),
          ),
        ),
        'page[number]': v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(1),
            ),
            '1',
          ),
          v.metadata({ default: 1 }),
        ),
        'page[size]': v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1, maximum: 250 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(1),
              v.maxValue(250),
            ),
            '20',
          ),
          v.metadata({ default: 20 }),
        ),
        sort: v.optional(v.pipe(v.literal('created_at'), v.metadata({ examples: ['created_at'] }))),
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
            'application/json': {
              schema: resolver(v.partial(v.object({ data: PhoneNumbersJobSchema }))),
            },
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
            'application/json': {
              schema: resolver(v.partial(v.object({ data: PhoneNumbersJobSchema }))),
            },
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
            'application/json': {
              schema: resolver(v.partial(v.object({ data: PhoneNumbersJobSchema }))),
            },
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
            'application/json': {
              schema: resolver(v.partial(v.object({ data: PhoneNumbersJobSchema }))),
            },
          },
          description: 'Phone numbers job details.',
        },
        default: GenericErrorResponseResponse,
      },
      summary: 'Retrieve a phone numbers job',
      tags: ['Number Background Jobs'],
    }),
    validator('param', v.object({ id: v.string() })),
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
      v.object({
        'page[number]': v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(1),
            ),
            '1',
          ),
          v.metadata({ default: 1 }),
        ),
        'page[size]': v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1, maximum: 250 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(1),
              v.maxValue(250),
            ),
            '20',
          ),
          v.metadata({ default: 20 }),
        ),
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
      v.object({
        'page[number]': v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(1),
            ),
            '1',
          ),
          v.metadata({ default: 1 }),
        ),
        'page[size]': v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1, maximum: 250 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(1),
              v.maxValue(250),
            ),
            '20',
          ),
          v.metadata({ default: 20 }),
        ),
        'filter[phone_number]': v.optional(v.string()),
        'filter[connection_name][contains]': v.optional(
          v.pipe(v.string(), v.metadata({ examples: ['test'] })),
        ),
        'filter[customer_reference]': v.optional(v.string()),
        'filter[usage_payment_method]': v.optional(
          v.pipe(v.picklist(['pay-per-minute', 'channel']), v.metadata({ examples: ['channel'] })),
        ),
        sort: v.optional(
          v.pipe(
            v.picklist(['purchased_at', 'phone_number', 'connection_name', 'usage_payment_method']),
            v.metadata({ examples: ['connection_name'] }),
          ),
        ),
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
    validator(
      'param',
      v.object({ id: v.pipe(v.string(), v.metadata({ examples: ['1293384261075731499'] })) }),
    ),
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
    validator(
      'param',
      v.object({ id: v.pipe(v.string(), v.metadata({ examples: ['1293384261075731499'] })) }),
    ),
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
    validator(
      'param',
      v.object({ id: v.pipe(v.string(), v.metadata({ examples: ['1293384261075731499'] })) }),
    ),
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
              schema: resolver(v.partial(v.object({ data: PhoneNumberWithVoiceSettingsSchema }))),
            },
          },
          description: 'Phone number emergency enabled.',
        },
        '202': {
          content: {
            'application/json': {
              schema: resolver(v.partial(v.object({ data: PhoneNumberWithVoiceSettingsSchema }))),
            },
          },
          description: 'Phone number emergency requested.',
        },
        default: GenericErrorResponseResponse,
      },
      summary: 'Enable emergency for a phone number',
      tags: ['Number Configurations'],
    }),
    validator(
      'param',
      v.object({ id: v.pipe(v.string(), v.metadata({ examples: ['1293384261075731499'] })) }),
    ),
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
    validator('param', v.object({ id: v.string() })),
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
    validator('param', v.object({ id: v.string() })),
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
    validator(
      'param',
      v.object({ id: v.pipe(v.string(), v.metadata({ examples: ['1293384261075731499'] })) }),
    ),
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
    validator(
      'param',
      v.object({ id: v.pipe(v.string(), v.metadata({ examples: ['1293384261075731499'] })) }),
    ),
    validator('json', UpdatePhoneNumberVoiceSettingsRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
