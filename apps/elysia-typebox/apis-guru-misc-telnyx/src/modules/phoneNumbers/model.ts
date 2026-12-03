import { t, type UnwrapSchema } from 'elysia'
import {
  CsvDownloadSchema,
  PaginationMetaSchema,
  PhoneNumberDeletedDetailedSchema,
  PhoneNumberDetailedSchema,
  PhoneNumberWithMessagingSettingsSchema,
  PhoneNumberWithVoiceSettingsSchema,
  PhoneNumbersJobSchema,
} from '../../components/schemas'

export const PhoneNumbersModel = {
  listPhoneNumbersQuery: t.Object({
    'page[number]': t.Optional(t.Integer({ minimum: 1, maximum: 9007199254740991, default: 1 })),
    'page[size]': t.Optional(t.Integer({ minimum: 1, maximum: 250, default: 20 })),
    'filter[tag]': t.Optional(t.String()),
    'filter[phone_number]': t.Optional(t.String()),
    'filter[status]': t.Optional(
      t.UnionEnum(
        [
          'purchase_pending',
          'purchase_failed',
          'port_pending',
          'active',
          'deleted',
          'port_failed',
          'emergency_only',
          'ported_out',
          'port_out_pending',
        ],
        { example: 'active', default: undefined },
      ),
    ),
    'filter[voice.connection_name][contains]': t.Optional(t.String({ example: 'test' })),
    'filter[voice.connection_name][starts_with]': t.Optional(t.String({ example: 'test' })),
    'filter[voice.connection_name][ends_with]': t.Optional(t.String({ example: 'test' })),
    'filter[voice.connection_name][eq]': t.Optional(t.String({ example: 'test' })),
    'filter[usage_payment_method]': t.Optional(
      t.UnionEnum(['pay-per-minute', 'channel'], { example: 'channel', default: undefined }),
    ),
    'filter[billing_group_id]': t.Optional(
      t.String({ example: '62e4bf2e-c278-4282-b524-488d9c9c43b2' }),
    ),
    'filter[emergency_address_id]': t.Optional(t.String({ example: '9102160989215728032' })),
    'filter[customer_reference]': t.Optional(t.String()),
    sort: t.Optional(
      t.UnionEnum(['purchased_at', 'phone_number', 'connection_name', 'usage_payment_method'], {
        example: 'connection_name',
        default: undefined,
      }),
    ),
  }),
  listPhoneNumbersResponse200: t.Object(
    {
      data: t.Optional(t.Array(PhoneNumberDetailedSchema)),
      meta: t.Optional(PaginationMetaSchema),
    },
    { title: 'List Phone Numbers Response' },
  ),
  listCsvDownloadsQuery: t.Object({
    'page[number]': t.Optional(t.Integer({ minimum: 1, maximum: 9007199254740991, default: 1 })),
    'page[size]': t.Optional(t.Integer({ minimum: 1, maximum: 250, default: 20 })),
  }),
  listCsvDownloadsResponse200: t.Object(
    { data: t.Optional(t.Array(CsvDownloadSchema)), meta: t.Optional(PaginationMetaSchema) },
    { title: 'List CSV Downloads Response' },
  ),
  createCsvDownloadResponse200: t.Object(
    { data: t.Optional(t.Array(CsvDownloadSchema)) },
    { title: 'CSV Download Response' },
  ),
  retrieveCsvDownloadParams: t.Object({ id: t.String() }),
  retrieveCsvDownloadResponse200: t.Object(
    { data: t.Optional(t.Array(CsvDownloadSchema)) },
    { title: 'CSV Download Response' },
  ),
  listOutboundChannelsResponse200: t.Object({
    data: t.Optional(
      t.Object({
        channels: t.Optional(
          t.Integer({
            maximum: 9007199254740991,
            example: 7,
            description: 'The current number of concurrent channels set for the account',
          }),
        ),
        record_type: t.Optional(
          t.String({
            example: 'inbound_channels',
            description: 'Identifies the type of the response',
          }),
        ),
      }),
    ),
  }),
  updateOutboundChannelsBody: t.Object({
    channels: t.Integer({
      maximum: 9007199254740991,
      example: 7,
      description: 'The new number of concurrent channels for the account',
    }),
  }),
  updateOutboundChannelsResponse200: t.Object({
    data: t.Optional(
      t.Object({
        channels: t.Optional(
          t.Integer({
            maximum: 9007199254740991,
            example: 7,
            description: 'The number of channels set for the account',
          }),
        ),
        record_type: t.Optional(
          t.String({
            example: 'inbound_channels',
            description: 'Identifies the type of the response',
          }),
        ),
      }),
    ),
  }),
  updateOutboundChannelsResponsedefault: t.Object({
    errors: t.Optional(
      t.Array(
        t.Object({
          code: t.String(),
          detail: t.Optional(t.String()),
          meta: t.Optional(t.Object({})),
          source: t.Optional(
            t.Object({
              parameter: t.Optional(
                t.String({ description: 'Indicates which query parameter caused the error.' }),
              ),
              pointer: t.Optional(
                t.String({
                  format: 'json-pointer',
                  description: 'JSON pointer (RFC6901) to the offending entity.',
                }),
              ),
            }),
          ),
          title: t.String(),
        }),
      ),
    ),
  }),
  listPhoneNumbersJobsQuery: t.Object({
    'filter[type]': t.Optional(
      t.UnionEnum(['update_emergency_settings', 'delete_phone_numbers', 'update_phone_numbers'], {
        example: 'update_emergency_settings',
        description: 'Identifies the type of the background job.',
        default: undefined,
      }),
    ),
    'page[number]': t.Optional(t.Integer({ minimum: 1, maximum: 9007199254740991, default: 1 })),
    'page[size]': t.Optional(t.Integer({ minimum: 1, maximum: 250, default: 20 })),
    sort: t.Optional(t.Literal('created_at', { example: 'created_at' })),
  }),
  listPhoneNumbersJobsResponse200: t.Object(
    { data: t.Optional(t.Array(PhoneNumbersJobSchema)), meta: t.Optional(PaginationMetaSchema) },
    { title: 'List Phone Numbers Background Jobs Response' },
  ),
  createPhoneNumbersJobDeletePhoneNumbersResponse202: t.Object(
    { data: t.Optional(PhoneNumbersJobSchema) },
    { title: 'Phone Numbers Job Delete Phone Numbers' },
  ),
  createPhoneNumbersJobUpdateEmergencySettingsResponse202: t.Object(
    { data: t.Optional(PhoneNumbersJobSchema) },
    { title: 'Phone Numbers Enable Emergency' },
  ),
  createPhoneNumbersJobUpdatePhoneNumberResponse202: t.Object(
    { data: t.Optional(PhoneNumbersJobSchema) },
    { title: 'Phone Numbers Job Update Phone Numbers' },
  ),
  retrievePhoneNumbersJobParams: t.Object({ id: t.String() }),
  retrievePhoneNumbersJobResponse200: t.Object(
    { data: t.Optional(PhoneNumbersJobSchema) },
    { title: 'Phone Numbers Job' },
  ),
  listPhoneNumbersWithMessagingSettingsQuery: t.Object({
    'page[number]': t.Optional(t.Integer({ minimum: 1, maximum: 9007199254740991, default: 1 })),
    'page[size]': t.Optional(t.Integer({ minimum: 1, maximum: 250, default: 20 })),
  }),
  listPhoneNumbersWithMessagingSettingsResponse200: t.Object(
    {
      data: t.Optional(t.Array(PhoneNumberWithMessagingSettingsSchema)),
      meta: t.Optional(PaginationMetaSchema),
    },
    { title: 'List Messaging Settings Response' },
  ),
  listPhoneNumbersWithVoiceSettingsQuery: t.Object({
    'page[number]': t.Optional(t.Integer({ minimum: 1, maximum: 9007199254740991, default: 1 })),
    'page[size]': t.Optional(t.Integer({ minimum: 1, maximum: 250, default: 20 })),
    'filter[phone_number]': t.Optional(t.String()),
    'filter[connection_name][contains]': t.Optional(t.String({ example: 'test' })),
    'filter[customer_reference]': t.Optional(t.String()),
    'filter[usage_payment_method]': t.Optional(
      t.UnionEnum(['pay-per-minute', 'channel'], { example: 'channel', default: undefined }),
    ),
    sort: t.Optional(
      t.UnionEnum(['purchased_at', 'phone_number', 'connection_name', 'usage_payment_method'], {
        example: 'connection_name',
        default: undefined,
      }),
    ),
  }),
  listPhoneNumbersWithVoiceSettingsResponse200: t.Object(
    {
      data: t.Optional(t.Array(PhoneNumberWithVoiceSettingsSchema)),
      meta: t.Optional(PaginationMetaSchema),
    },
    { title: 'List Phone Numbers With Voice Settings Response' },
  ),
  retrievePhoneNumberParams: t.Object({ id: t.String({ example: '1293384261075731499' }) }),
  retrievePhoneNumberResponse200: t.Object(
    { data: t.Optional(PhoneNumberDetailedSchema) },
    { title: 'Phone Number Response' },
  ),
  deletePhoneNumberParams: t.Object({ id: t.String({ example: '1293384261075731499' }) }),
  deletePhoneNumberResponse200: t.Object(
    { data: t.Optional(PhoneNumberDeletedDetailedSchema) },
    { title: 'Phone Number Response' },
  ),
  updatePhoneNumberParams: t.Object({ id: t.String({ example: '1293384261075731499' }) }),
  updatePhoneNumberResponse200: t.Object(
    { data: t.Optional(PhoneNumberDetailedSchema) },
    { title: 'Phone Number Response' },
  ),
  enableEmergencyPhoneNumberParams: t.Object({ id: t.String({ example: '1293384261075731499' }) }),
  enableEmergencyPhoneNumberResponse200: t.Object(
    { data: t.Optional(PhoneNumberWithVoiceSettingsSchema) },
    { title: 'Phone Number Enable Emergency' },
  ),
  enableEmergencyPhoneNumberResponse202: t.Object(
    { data: t.Optional(PhoneNumberWithVoiceSettingsSchema) },
    { title: 'Phone Number Enable Emergency' },
  ),
  retrievePhoneNumberWithMessagingSettingsParams: t.Object({ id: t.String() }),
  retrievePhoneNumberWithMessagingSettingsResponse200: t.Object(
    { data: t.Optional(PhoneNumberWithMessagingSettingsSchema) },
    { title: 'Retrieve Messaging Settings Response' },
  ),
  updatePhoneNumberWithMessagingSettingsParams: t.Object({ id: t.String() }),
  updatePhoneNumberWithMessagingSettingsResponse200: t.Object(
    { data: t.Optional(PhoneNumberWithMessagingSettingsSchema) },
    { title: 'Retrieve Messaging Settings Response' },
  ),
  retrievePhoneNumberWithVoiceSettingsParams: t.Object({
    id: t.String({ example: '1293384261075731499' }),
  }),
  retrievePhoneNumberWithVoiceSettingsResponse200: t.Object(
    { data: t.Optional(PhoneNumberWithVoiceSettingsSchema) },
    { title: 'Retrieve Phone Number Voice Response' },
  ),
  updatePhoneNumberWithVoiceSettingsParams: t.Object({
    id: t.String({ example: '1293384261075731499' }),
  }),
  updatePhoneNumberWithVoiceSettingsResponse200: t.Object(
    { data: t.Optional(PhoneNumberWithVoiceSettingsSchema) },
    { title: 'Retrieve Phone Number Voice Response' },
  ),
} as const

export type PhoneNumbersModel = {
  [k in keyof typeof PhoneNumbersModel]: UnwrapSchema<(typeof PhoneNumbersModel)[k]>
}
