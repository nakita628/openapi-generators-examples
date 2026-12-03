import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  CreateMessagingProfileRequestSchema,
  MessagingProfileDetailedMetricsSchema,
  MessagingProfileSchema,
  NumberPoolSettingsSchema,
  PaginationMetaSchema,
  PhoneNumberWithMessagingSettingsSchema,
  ShortCodeSchema,
  UrlShortenerSettingsSchema,
} from '../components'

const t = initTRPC.create()

export const messagingProfilesRouter = t.router({
  getMessagingProfiles: t.procedure
    .input(
      type({
        'page[number]?': 'number.integer >= 1',
        'page[size]?': 'number.integer >= 1 & number.integer <= 250',
      }),
    )
    .output(type({ 'data?': type(MessagingProfileSchema).array(), 'meta?': PaginationMetaSchema }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postMessagingProfiles: t.procedure
    .input(CreateMessagingProfileRequestSchema)
    .output(type({ 'data?': MessagingProfileSchema }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMessagingProfilesId: t.procedure
    .input(type({ id: 'string.uuid' }))
    .output(type({ 'data?': MessagingProfileSchema }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteMessagingProfilesId: t.procedure
    .input(type({ id: 'string.uuid' }))
    .output(type({ 'data?': MessagingProfileSchema }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchMessagingProfilesId: t.procedure
    .input(
      type({
        id: 'string.uuid',
        'created_at?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ).describe('ISO 8601 formatted date indicating when the resource was created.'),
        'enabled?': type('boolean').describe(
          'Specifies whether the messaging profile is enabled or not.',
        ),
        'name?': type('string').describe('A user friendly name for the messaging profile.'),
        'number_pool_settings?': NumberPoolSettingsSchema,
        'record_type?': type("'messaging_profile'").describe(
          'Identifies the type of the resource.',
        ),
        'updated_at?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ).describe('ISO 8601 formatted date indicating when the resource was updated.'),
        'url_shortener_settings?': UrlShortenerSettingsSchema,
        'v1_secret?': type('string').describe('Secret used to authenticate with v1 endpoints.'),
        'webhook_api_version?': type("'1' | '2' | '2010-04-01'").describe(
          'Determines which webhook format will be used, Telnyx API v1, v2, or a legacy 2010-04-01 format.',
        ),
        'webhook_failover_url?': type('string.url | null').describe(
          'The failover URL where webhooks related to this messaging profile will be sent if sending to the primary URL fails.',
        ),
        'webhook_url?': type('string.url | null').describe(
          'The URL where webhooks related to this messaging profile will be sent.',
        ),
        'whitelisted_destinations?': type(
          type(
            type('string')
              .and(/^[A-Z]{2}$/)
              .describe('ISO 3166-1 alpha-2 country code.'),
          ).array(),
        )
          .or('null')
          .describe(
            'Destinations to which the messaging profile is allowed to send. If set to `null`, all destinations will be allowed. Setting a value of `["*"]` has the equivalent effect. The elements in the list must be valid ISO 3166-1 alpha-2 country codes.',
          ),
      }),
    )
    .output(type({ 'data?': MessagingProfileSchema }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMessagingProfilesIdMetrics: t.procedure
    .input(type({ id: 'string.uuid', 'time_frame?': "'1h' | '3h' | '24h' | '3d' | '7d' | '30d'" }))
    .output(type({ 'data?': MessagingProfileDetailedMetricsSchema }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMessagingProfilesIdPhoneNumbers: t.procedure
    .input(
      type({
        'page[number]?': 'number.integer >= 1',
        'page[size]?': 'number.integer >= 1 & number.integer <= 250',
        id: 'string.uuid',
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
  getMessagingProfilesIdShortCodes: t.procedure
    .input(
      type({
        'page[number]?': 'number.integer >= 1',
        'page[size]?': 'number.integer >= 1 & number.integer <= 250',
        id: 'string.uuid',
      }),
    )
    .output(type({ 'data?': type(ShortCodeSchema).array(), 'meta?': PaginationMetaSchema }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
