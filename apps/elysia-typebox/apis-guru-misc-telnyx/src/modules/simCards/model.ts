import { t, type UnwrapSchema } from 'elysia'
import {
  MobileOperatorNetworkPreferencesRequestSchema,
  PaginationMetaSchema,
  SIMCardSchema,
  SIMCardNetworkPreferenceWithOTAUpdatesSchema,
  SIMCardPublicIPSchema,
  SimpleSIMCardSchema,
  WirelessConnectivityLogSchema,
} from '../../components/schemas'

export const SimCardsModel = {
  SimCardsGetQuery: t.Object({
    'page[number]': t.Optional(t.Integer({ minimum: 1, maximum: 9007199254740991, default: 1 })),
    'page[size]': t.Optional(t.Integer({ minimum: 1, maximum: 250, default: 20 })),
    include_sim_card_group: t.Optional(t.Boolean({ example: true, default: false })),
    'filter[sim_card_group_id]': t.Optional(
      t.String({ format: 'uuid', example: '47a1c2b0-cc7b-4ab1-bb98-b33fb0fc61b9' }),
    ),
    'filter[tags]': t.Optional(
      t.Array(t.String(), { example: ['personal', 'customers', 'active-customers'] }),
    ),
    'filter[iccid]': t.Optional(t.String({ example: '89310410106543789301' })),
  }),
  SimCardsGetResponse200: t.Object({
    data: t.Optional(t.Array(SimpleSIMCardSchema)),
    meta: t.Optional(PaginationMetaSchema),
  }),
  postValidateRegistrationCodesBody: t.Object(
    { registration_codes: t.Optional(t.Array(t.String())) },
    {
      example: { registration_codes: ['123456780', '1231231230'] },
      description: 'The object containing the Array of SIM card registration codes.',
    },
  ),
  SimCardGetParams: t.Object({
    sim_card_id: t.String({ format: 'uuid', example: '6a09cdc3-8948-47f0-aa62-74ac943d6c58' }),
  }),
  SimCardGetQuery: t.Object({
    include_sim_card_group: t.Optional(t.Boolean({ example: true, default: false })),
  }),
  SimCardGetResponse200: t.Object({ data: t.Optional(SIMCardSchema) }),
  SimCardDeleteParams: t.Object({
    sim_card_id: t.String({ format: 'uuid', example: '6a09cdc3-8948-47f0-aa62-74ac943d6c58' }),
  }),
  SimCardDeleteResponse200: t.Object({ data: t.Optional(SIMCardSchema) }),
  SimCardUpdateParams: t.Object({
    sim_card_id: t.String({ format: 'uuid', example: '6a09cdc3-8948-47f0-aa62-74ac943d6c58' }),
  }),
  SimCardUpdateResponse200: t.Object({ data: t.Optional(SIMCardSchema) }),
  SimCardDisableParams: t.Object({
    sim_card_id: t.String({ format: 'uuid', example: '6a09cdc3-8948-47f0-aa62-74ac943d6c58' }),
  }),
  SimCardDisableResponse202: t.Object({ data: t.Optional(SimpleSIMCardSchema) }),
  SimCardEnableParams: t.Object({
    sim_card_id: t.String({ format: 'uuid', example: '6a09cdc3-8948-47f0-aa62-74ac943d6c58' }),
  }),
  SimCardEnableResponse202: t.Object({ data: t.Optional(SimpleSIMCardSchema) }),
  SimCardSetStandbyParams: t.Object({
    sim_card_id: t.String({ format: 'uuid', example: '6a09cdc3-8948-47f0-aa62-74ac943d6c58' }),
  }),
  SimCardSetStandbyResponse202: t.Object({ data: t.Optional(SimpleSIMCardSchema) }),
  SIMCardNetworkPreferencesGetParams: t.Object({
    sim_card_id: t.String({ format: 'uuid', example: '6a09cdc3-8948-47f0-aa62-74ac943d6c58' }),
  }),
  SIMCardNetworkPreferencesGetQuery: t.Object({
    include_ota_updates: t.Optional(t.Boolean({ example: true, default: false })),
  }),
  SIMCardNetworkPreferencesGetResponse200: t.Object({
    data: t.Optional(SIMCardNetworkPreferenceWithOTAUpdatesSchema),
  }),
  SIMCardNetworkPreferencesPutParams: t.Object({
    sim_card_id: t.String({ format: 'uuid', example: '6a09cdc3-8948-47f0-aa62-74ac943d6c58' }),
  }),
  SIMCardNetworkPreferencesPutBody: t.Object({
    mobile_operator_networks_preferences: t.Optional(
      t.Array(MobileOperatorNetworkPreferencesRequestSchema, {
        description:
          'A list of mobile operator networks and the priority that should be applied when the SIM is connecting to the network.',
      }),
    ),
  }),
  SIMCardNetworkPreferencesPutResponse202: t.Object({
    data: t.Optional(SIMCardNetworkPreferenceWithOTAUpdatesSchema),
  }),
  SIMCardNetworkPreferencesDeleteParams: t.Object({
    sim_card_id: t.String({ format: 'uuid', example: '6a09cdc3-8948-47f0-aa62-74ac943d6c58' }),
  }),
  SIMCardNetworkPreferencesDeleteResponse202: t.Object({
    data: t.Optional(SIMCardNetworkPreferenceWithOTAUpdatesSchema),
  }),
  SIMCardPublicIPGetParams: t.Object({
    sim_card_id: t.String({ format: 'uuid', example: '6a09cdc3-8948-47f0-aa62-74ac943d6c58' }),
  }),
  SIMCardPublicIPGetResponse200: t.Object({ data: t.Optional(SIMCardPublicIPSchema) }),
  SIMCardPublicIPPostParams: t.Object({
    sim_card_id: t.String({ format: 'uuid', example: '6a09cdc3-8948-47f0-aa62-74ac943d6c58' }),
  }),
  SIMCardPublicIPPostResponse202: t.Object({ data: t.Optional(SIMCardPublicIPSchema) }),
  SIMCardPublicIPDeleteParams: t.Object({
    sim_card_id: t.String({ format: 'uuid', example: '6a09cdc3-8948-47f0-aa62-74ac943d6c58' }),
  }),
  SIMCardPublicIPDeleteResponse200: t.Object({ data: t.Optional(SIMCardPublicIPSchema) }),
  SIMCardPublicIPDeleteResponse202: t.Object({ data: t.Optional(SIMCardPublicIPSchema) }),
  WirelessConnectivityLogsGetParams: t.Object({
    sim_card_id: t.String({ format: 'uuid', example: '6a09cdc3-8948-47f0-aa62-74ac943d6c58' }),
  }),
  WirelessConnectivityLogsGetQuery: t.Object({
    'page[number]': t.Optional(t.Integer({ minimum: 1, maximum: 9007199254740991, default: 1 })),
    'page[size]': t.Optional(t.Integer({ minimum: 1, maximum: 250, default: 20 })),
  }),
  WirelessConnectivityLogsGetResponse200: t.Object({
    data: t.Optional(t.Array(WirelessConnectivityLogSchema)),
    meta: t.Optional(PaginationMetaSchema),
  }),
} as const

export type SimCardsModel = {
  [k in keyof typeof SimCardsModel]: UnwrapSchema<(typeof SimCardsModel)[k]>
}
