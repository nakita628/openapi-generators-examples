import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, Codec, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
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

const toStandardSchemaV1 = <T extends TSchema>(schema: T) => {
  const validator = Compile(schema)
  return Object.assign(validator, {
    '~standard': {
      version: 1 as const,
      vendor: 'typebox',
      validate: (value: unknown) =>
        validator.Check(value)
          ? { value: validator.Decode(value) }
          : {
              issues: validator.Errors(value).map((error) => ({
                message: error.message,
                path: error.instancePath
                  .split('/')
                  .slice(1)
                  .map((key) => key.replaceAll('~1', '/').replaceAll('~0', '~')),
              })),
            },
      types: undefined as
        | { readonly input: StaticEncode<T>; readonly output: StaticDecode<T> }
        | undefined,
    },
  })
}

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
      toStandardSchemaV1(
        Type.Object({
          'page[number]': Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '1' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= 1,
                () => 'must be >= 1',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          'page[size]': Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.Refine(
                    Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '20' }),
                    (value) => Number.isSafeInteger(Number(value)),
                    () => 'must be a safe integer',
                  ),
                  (value) => Number(value) >= 1,
                  () => 'must be >= 1',
                ),
                (value) => Number(value) <= 250,
                () => 'must be <= 250',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          'filter[tag]': Type.Optional(Type.String()),
          'filter[phone_number]': Type.Optional(Type.String()),
          'filter[status]': Type.Optional(
            Type.Union(
              [
                Type.Literal('purchase_pending'),
                Type.Literal('purchase_failed'),
                Type.Literal('port_pending'),
                Type.Literal('active'),
                Type.Literal('deleted'),
                Type.Literal('port_failed'),
                Type.Literal('emergency_only'),
                Type.Literal('ported_out'),
                Type.Literal('port_out_pending'),
              ],
              { examples: ['active'] },
            ),
          ),
          'filter[voice.connection_name][contains]': Type.Optional(
            Type.String({ examples: ['test'] }),
          ),
          'filter[voice.connection_name][starts_with]': Type.Optional(
            Type.String({ examples: ['test'] }),
          ),
          'filter[voice.connection_name][ends_with]': Type.Optional(
            Type.String({ examples: ['test'] }),
          ),
          'filter[voice.connection_name][eq]': Type.Optional(Type.String({ examples: ['test'] })),
          'filter[usage_payment_method]': Type.Optional(
            Type.Union([Type.Literal('pay-per-minute'), Type.Literal('channel')], {
              examples: ['channel'],
            }),
          ),
          'filter[billing_group_id]': Type.Optional(
            Type.String({ examples: ['62e4bf2e-c278-4282-b524-488d9c9c43b2'] }),
          ),
          'filter[emergency_address_id]': Type.Optional(
            Type.String({ examples: ['9102160989215728032'] }),
          ),
          'filter[customer_reference]': Type.Optional(Type.String()),
          sort: Type.Optional(
            Type.Union(
              [
                Type.Literal('purchased_at'),
                Type.Literal('phone_number'),
                Type.Literal('connection_name'),
                Type.Literal('usage_payment_method'),
              ],
              { examples: ['connection_name'] },
            ),
          ),
        }),
      ),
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
      toStandardSchemaV1(
        Type.Object({
          'page[number]': Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '1' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= 1,
                () => 'must be >= 1',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          'page[size]': Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.Refine(
                    Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '20' }),
                    (value) => Number.isSafeInteger(Number(value)),
                    () => 'must be a safe integer',
                  ),
                  (value) => Number(value) >= 1,
                  () => 'must be >= 1',
                ),
                (value) => Number(value) <= 250,
                () => 'must be <= 250',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
        }),
      ),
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
    validator('param', toStandardSchemaV1(Type.Object({ id: Type.String() }))),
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
                toStandardSchemaV1(
                  Type.Object({
                    data: Type.Optional(
                      Type.Object({
                        channels: Type.Optional(
                          Type.Integer({
                            description:
                              'The current number of concurrent channels set for the account',
                            examples: [7],
                          }),
                        ),
                        record_type: Type.Optional(
                          Type.String({
                            description: 'Identifies the type of the response',
                            examples: ['inbound_channels'],
                          }),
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
                toStandardSchemaV1(
                  Type.Object({
                    data: Type.Optional(
                      Type.Object({
                        channels: Type.Optional(
                          Type.Integer({
                            description: 'The number of channels set for the account',
                            examples: [7],
                          }),
                        ),
                        record_type: Type.Optional(
                          Type.String({
                            description: 'Identifies the type of the response',
                            examples: ['inbound_channels'],
                          }),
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
                toStandardSchemaV1(
                  Type.Object({
                    errors: Type.Optional(
                      Type.Array(
                        Type.Object({
                          code: Type.String(),
                          detail: Type.Optional(Type.String()),
                          meta: Type.Optional(Type.Object({})),
                          source: Type.Optional(
                            Type.Object({
                              parameter: Type.Optional(
                                Type.String({
                                  description: 'Indicates which query parameter caused the error.',
                                }),
                              ),
                              pointer: Type.Optional(
                                Type.String({
                                  description: 'JSON pointer (RFC6901) to the offending entity.',
                                }),
                              ),
                            }),
                          ),
                          title: Type.String(),
                        }),
                      ),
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
      toStandardSchemaV1(
        Type.Object({
          channels: Type.Integer({
            description: 'The new number of concurrent channels for the account',
            examples: [7],
          }),
        }),
      ),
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
      toStandardSchemaV1(
        Type.Object({
          'filter[type]': Type.Optional(
            Type.Union(
              [
                Type.Literal('update_emergency_settings'),
                Type.Literal('delete_phone_numbers'),
                Type.Literal('update_phone_numbers'),
              ],
              {
                description: 'Identifies the type of the background job.',
                examples: ['update_emergency_settings'],
              },
            ),
          ),
          'page[number]': Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '1' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= 1,
                () => 'must be >= 1',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          'page[size]': Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.Refine(
                    Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '20' }),
                    (value) => Number.isSafeInteger(Number(value)),
                    () => 'must be a safe integer',
                  ),
                  (value) => Number(value) >= 1,
                  () => 'must be >= 1',
                ),
                (value) => Number(value) <= 250,
                () => 'must be <= 250',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          sort: Type.Optional(Type.Literal('created_at', { examples: ['created_at'] })),
        }),
      ),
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
              schema: resolver(
                toStandardSchemaV1(Type.Object({ data: Type.Optional(PhoneNumbersJobSchema) })),
              ),
            },
          },
          description: 'Phone numbers job delete phone numbers requested.',
        },
        default: GenericErrorResponseResponse,
      },
      summary: 'Delete a batch of numbers',
      tags: ['Number Background Jobs'],
    }),
    validator('json', toStandardSchemaV1(PhoneNumbersJobDeletePhoneNumbersRequestSchema)),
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
              schema: resolver(
                toStandardSchemaV1(Type.Object({ data: Type.Optional(PhoneNumbersJobSchema) })),
              ),
            },
          },
          description: 'Phone numbers enable emergency requested.',
        },
        default: GenericErrorResponseResponse,
      },
      summary: 'Update the emergency settings from a batch of numbers',
      tags: ['Number Background Jobs'],
    }),
    validator('json', toStandardSchemaV1(PhoneNumbersJobUpdateEmergencySettingsRequestSchema)),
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
              schema: resolver(
                toStandardSchemaV1(Type.Object({ data: Type.Optional(PhoneNumbersJobSchema) })),
              ),
            },
          },
          description: 'Phone numbers job update phone numbers requested.',
        },
        default: GenericErrorResponseResponse,
      },
      summary: 'Update a batch of numbers',
      tags: ['Number Background Jobs'],
    }),
    validator('json', toStandardSchemaV1(PhoneNumbersJobUpdatePhoneNumbersRequestSchema)),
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
              schema: resolver(
                toStandardSchemaV1(Type.Object({ data: Type.Optional(PhoneNumbersJobSchema) })),
              ),
            },
          },
          description: 'Phone numbers job details.',
        },
        default: GenericErrorResponseResponse,
      },
      summary: 'Retrieve a phone numbers job',
      tags: ['Number Background Jobs'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ id: Type.String() }))),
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
      toStandardSchemaV1(
        Type.Object({
          'page[number]': Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '1' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= 1,
                () => 'must be >= 1',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          'page[size]': Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.Refine(
                    Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '20' }),
                    (value) => Number.isSafeInteger(Number(value)),
                    () => 'must be a safe integer',
                  ),
                  (value) => Number(value) >= 1,
                  () => 'must be >= 1',
                ),
                (value) => Number(value) <= 250,
                () => 'must be <= 250',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
        }),
      ),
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
      toStandardSchemaV1(
        Type.Object({
          'page[number]': Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '1' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= 1,
                () => 'must be >= 1',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          'page[size]': Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.Refine(
                    Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '20' }),
                    (value) => Number.isSafeInteger(Number(value)),
                    () => 'must be a safe integer',
                  ),
                  (value) => Number(value) >= 1,
                  () => 'must be >= 1',
                ),
                (value) => Number(value) <= 250,
                () => 'must be <= 250',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          'filter[phone_number]': Type.Optional(Type.String()),
          'filter[connection_name][contains]': Type.Optional(Type.String({ examples: ['test'] })),
          'filter[customer_reference]': Type.Optional(Type.String()),
          'filter[usage_payment_method]': Type.Optional(
            Type.Union([Type.Literal('pay-per-minute'), Type.Literal('channel')], {
              examples: ['channel'],
            }),
          ),
          sort: Type.Optional(
            Type.Union(
              [
                Type.Literal('purchased_at'),
                Type.Literal('phone_number'),
                Type.Literal('connection_name'),
                Type.Literal('usage_payment_method'),
              ],
              { examples: ['connection_name'] },
            ),
          ),
        }),
      ),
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
      toStandardSchemaV1(Type.Object({ id: Type.String({ examples: ['1293384261075731499'] }) })),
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
      toStandardSchemaV1(Type.Object({ id: Type.String({ examples: ['1293384261075731499'] }) })),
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
      toStandardSchemaV1(Type.Object({ id: Type.String({ examples: ['1293384261075731499'] }) })),
    ),
    validator('json', toStandardSchemaV1(UpdatePhoneNumberRequestSchema)),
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
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({ data: Type.Optional(PhoneNumberWithVoiceSettingsSchema) }),
                ),
              ),
            },
          },
          description: 'Phone number emergency enabled.',
        },
        '202': {
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({ data: Type.Optional(PhoneNumberWithVoiceSettingsSchema) }),
                ),
              ),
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
      toStandardSchemaV1(Type.Object({ id: Type.String({ examples: ['1293384261075731499'] }) })),
    ),
    validator('json', toStandardSchemaV1(PhoneNumberEnableEmergencyRequestSchema)),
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
    validator('param', toStandardSchemaV1(Type.Object({ id: Type.String() }))),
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
    validator('param', toStandardSchemaV1(Type.Object({ id: Type.String() }))),
    validator('json', toStandardSchemaV1(UpdatePhoneNumberMessagingSettingsRequestSchema)),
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
      toStandardSchemaV1(Type.Object({ id: Type.String({ examples: ['1293384261075731499'] }) })),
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
      toStandardSchemaV1(Type.Object({ id: Type.String({ examples: ['1293384261075731499'] }) })),
    ),
    validator('json', toStandardSchemaV1(UpdatePhoneNumberVoiceSettingsRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
