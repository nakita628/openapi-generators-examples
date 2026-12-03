import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  CallForwardingSchema,
  CallRecordingSchema,
  CnamListingSchema,
  CsvDownloadSchema,
  MediaFeaturesSchema,
  PaginationMetaSchema,
  PhoneNumberDeletedDetailedSchema,
  PhoneNumberDetailedSchema,
  PhoneNumberWithMessagingSettingsSchema,
  PhoneNumberWithVoiceSettingsSchema,
  PhoneNumbersJobDeletePhoneNumbersRequestSchema,
  PhoneNumbersJobSchema,
  PhoneNumbersJobUpdateEmergencySettingsRequestSchema,
  PhoneNumbersJobUpdatePhoneNumbersRequestSchema,
} from '../components'

const t = initTRPC.create()

export const phoneNumbersRouter = t.router({
  getPhoneNumbers: t.procedure
    .input(
      type({
        'page[number]?': 'number.integer >= 1',
        'page[size]?': 'number.integer >= 1 & number.integer <= 250',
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
    )
    .output(
      type({ 'data?': type(PhoneNumberDetailedSchema).array(), 'meta?': PaginationMetaSchema }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPhoneNumbersCsvDownloads: t.procedure
    .input(
      type({
        'page[number]?': 'number.integer >= 1',
        'page[size]?': 'number.integer >= 1 & number.integer <= 250',
      }),
    )
    .output(type({ 'data?': type(CsvDownloadSchema).array(), 'meta?': PaginationMetaSchema }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postPhoneNumbersCsvDownloads: t.procedure
    .output(type({ 'data?': type(CsvDownloadSchema).array() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPhoneNumbersCsvDownloadsId: t.procedure
    .input(type({ id: 'string' }))
    .output(type({ 'data?': type(CsvDownloadSchema).array() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPhoneNumbersInboundChannels: t.procedure
    .output(
      type({
        'data?': type({
          'channels?': type('number.integer').describe(
            'The current number of concurrent channels set for the account',
          ),
          'record_type?': type('string').describe('Identifies the type of the response'),
        }),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchPhoneNumbersInboundChannels: t.procedure
    .input(
      type({
        channels: type('number.integer').describe(
          'The new number of concurrent channels for the account',
        ),
      }),
    )
    .output(
      type({
        'data?': type({
          'channels?': type('number.integer').describe(
            'The number of channels set for the account',
          ),
          'record_type?': type('string').describe('Identifies the type of the response'),
        }),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPhoneNumbersJobs: t.procedure
    .input(
      type({
        'filter[type]?': type(
          "'update_emergency_settings' | 'delete_phone_numbers' | 'update_phone_numbers'",
        ).describe('Identifies the type of the background job.'),
        'page[number]?': 'number.integer >= 1',
        'page[size]?': 'number.integer >= 1 & number.integer <= 250',
        'sort?': "'created_at'",
      }),
    )
    .output(type({ 'data?': type(PhoneNumbersJobSchema).array(), 'meta?': PaginationMetaSchema }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postPhoneNumbersJobsDeletePhoneNumbers: t.procedure
    .input(PhoneNumbersJobDeletePhoneNumbersRequestSchema)
    .output(type({ 'data?': PhoneNumbersJobSchema }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postPhoneNumbersJobsUpdateEmergencySettings: t.procedure
    .input(PhoneNumbersJobUpdateEmergencySettingsRequestSchema)
    .output(type({ 'data?': PhoneNumbersJobSchema }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postPhoneNumbersJobsUpdatePhoneNumbers: t.procedure
    .input(PhoneNumbersJobUpdatePhoneNumbersRequestSchema)
    .output(type({ 'data?': PhoneNumbersJobSchema }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPhoneNumbersJobsId: t.procedure
    .input(type({ id: 'string' }))
    .output(type({ 'data?': PhoneNumbersJobSchema }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPhoneNumbersMessaging: t.procedure
    .input(
      type({
        'page[number]?': 'number.integer >= 1',
        'page[size]?': 'number.integer >= 1 & number.integer <= 250',
      }),
    )
    .output(
      type({
        'data?': type(PhoneNumberWithMessagingSettingsSchema).array(),
        'meta?': PaginationMetaSchema,
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPhoneNumbersVoice: t.procedure
    .input(
      type({
        'page[number]?': 'number.integer >= 1',
        'page[size]?': 'number.integer >= 1 & number.integer <= 250',
        'filter[phone_number]?': 'string',
        'filter[connection_name][contains]?': 'string',
        'filter[customer_reference]?': 'string',
        'filter[usage_payment_method]?': "'pay-per-minute' | 'channel'",
        'sort?': "'purchased_at' | 'phone_number' | 'connection_name' | 'usage_payment_method'",
      }),
    )
    .output(
      type({
        'data?': type(PhoneNumberWithVoiceSettingsSchema).array(),
        'meta?': PaginationMetaSchema,
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPhoneNumbersId: t.procedure
    .input(type({ id: 'string' }))
    .output(type({ 'data?': PhoneNumberDetailedSchema }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deletePhoneNumbersId: t.procedure
    .input(type({ id: 'string' }))
    .output(type({ 'data?': PhoneNumberDeletedDetailedSchema }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchPhoneNumbersId: t.procedure
    .input(
      type({
        id: 'string',
        'billing_group_id?': type('string').describe(
          'Identifies the billing group associated with the phone number.',
        ),
        'connection_id?': type('string').describe(
          'Identifies the connection associated with the phone number.',
        ),
        'customer_reference?': type('string').describe(
          'A customer reference string for customer look ups.',
        ),
        'external_pin?': type('string').describe(
          'If someone attempts to port your phone number away from Telnyx and your phone number has an external PIN set, we will attempt to verify that you provided the correct external PIN to the winning carrier. Note that not all carriers cooperate with this security mechanism.',
        ),
        'number_level_routing?': type("'enabled' | 'disabled'").describe(
          'Specifies whether the number can have overrides to the routing settings on itself (enabled) or if it uses the associated connection for all routing settings (disabled). Defaults to enabled but will be changed to disabled in the future. There are performance advantages to using disabled and setting all routing information at the connection level.',
        ),
        'tags?': type('string[]').describe(
          'A list of user-assigned tags to help organize phone numbers.',
        ),
      }),
    )
    .output(type({ 'data?': PhoneNumberDetailedSchema }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postPhoneNumbersIdActionsEnableEmergency: t.procedure
    .input(
      type({
        id: 'string',
        emergency_address_id: type('string').describe(
          'Identifies the address to be used with emergency services.',
        ),
        emergency_enabled: type('boolean').describe(
          'Indicates whether to enable emergency services on this number.',
        ),
      }),
    )
    .output(type({ 'data?': PhoneNumberWithVoiceSettingsSchema }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPhoneNumbersIdMessaging: t.procedure
    .input(type({ id: 'string' }))
    .output(type({ 'data?': PhoneNumberWithMessagingSettingsSchema }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchPhoneNumbersIdMessaging: t.procedure
    .input(
      type({
        id: 'string',
        'messaging_product?': type('string').describe(
          'The requested messaging product the number should be on',
        ),
        'messaging_profile_id?': type('string').describe(
          'Unique identifier for a messaging profile.',
        ),
      }),
    )
    .output(type({ 'data?': PhoneNumberWithMessagingSettingsSchema }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPhoneNumbersIdVoice: t.procedure
    .input(type({ id: 'string' }))
    .output(type({ 'data?': PhoneNumberWithVoiceSettingsSchema }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchPhoneNumbersIdVoice: t.procedure
    .input(
      type({
        id: 'string',
        'call_forwarding?': CallForwardingSchema,
        'call_recording?': CallRecordingSchema,
        'cnam_listing?': CnamListingSchema,
        'media_features?': MediaFeaturesSchema,
        'tech_prefix_enabled?': type('boolean').describe(
          'Controls whether a tech prefix is enabled for this phone number.',
        ),
        'translated_number?': type('string').describe(
          'This field allows you to rewrite the destination number of an inbound call before the call is routed to you. The value of this field may be any alphanumeric value, and the value will replace the number originally dialed.',
        ),
        'usage_payment_method?': type("'pay-per-minute' | 'channel'").describe(
          'Controls whether a number is billed per minute or uses your concurrent channels.',
        ),
      }),
    )
    .output(type({ 'data?': PhoneNumberWithVoiceSettingsSchema }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
