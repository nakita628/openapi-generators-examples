import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  MobileOperatorNetworkPreferencesRequestSchema,
  PaginationMetaSchema,
  SIMCardNetworkPreferenceWithOTAUpdatesSchema,
  SIMCardPublicIPSchema,
  SIMCardRegistrationCodeValidationsSchema,
  SIMCardSchema,
  SimpleSIMCardSchema,
  WirelessConnectivityLogSchema,
} from '../components'

const t = initTRPC.create()

export const simCardsRouter = t.router({
  getSimCards: t.procedure
    .input(
      type({
        'page[number]?': 'number.integer >= 1',
        'page[size]?': 'number.integer >= 1 & number.integer <= 250',
        'include_sim_card_group?': 'boolean',
        'filter[sim_card_group_id]?': 'string.uuid',
        'filter[tags]?': 'string[]',
        'filter[iccid]?': 'string',
      }),
    )
    .output(type({ 'data?': type(SimpleSIMCardSchema).array(), 'meta?': PaginationMetaSchema }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSimCardsActionsValidateRegistrationCodes: t.procedure
    .input(
      type({ 'registration_codes?': 'string[]' }).describe(
        'The object containing the Array of SIM card registration codes.',
      ),
    )
    .output(SIMCardRegistrationCodeValidationsSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSimCardsId: t.procedure
    .input(type({ id: 'string.uuid', 'include_sim_card_group?': 'boolean' }))
    .output(type({ 'data?': SIMCardSchema }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteSimCardsId: t.procedure
    .input(type({ id: 'string.uuid' }))
    .output(type({ 'data?': SIMCardSchema }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchSimCardsId: t.procedure
    .input(
      type({
        id: 'string.uuid',
        'created_at?': type('string').describe(
          'ISO 8601 formatted date-time indicating when the resource was created.',
        ),
        'iccid?': type('string').describe(
          "The ICCID is the identifier of the specific SIM card/chip. Each SIM is internationally identified by its integrated circuit card identifier (ICCID). ICCIDs are stored in the SIM card's memory and are also engraved or printed on the SIM card body during a process called personalization.\n",
        ),
        'imsi?': type('string').describe(
          'SIM cards are identified on their individual operator networks by a unique International Mobile Subscriber Identity (IMSI). <br/>\nMobile network operators connect mobile phone calls and communicate with their market SIM cards using their IMSIs. The IMSI is stored in the Subscriber  Identity Module (SIM) inside the device and is sent by the device to the appropriate network. It is used to acquire the details of the device in the Home  Location Register (HLR) or the Visitor Location Register (VLR).\n',
        ),
        'ipv4?': type('string').describe(
          "The SIM's address in the currently connected network. This IPv4 address is usually obtained dynamically, so it may vary according to the location or new connections.\n",
        ),
        'ipv6?': type('string').describe(
          "The SIM's address in the currently connected network. This IPv6 address is usually obtained dynamically, so it may vary according to the location or new connections.\n",
        ),
        'msisdn?': type('string').describe(
          "Mobile Station International Subscriber Directory Number (MSISDN) is a number used to identify a mobile phone number internationally. <br/>\nMSISDN is defined by the E.164 numbering plan. It includes a country code and a National Destination Code which identifies the subscriber's operator.\n",
        ),
        'record_type?': 'string',
        'sim_card_group_id?': type('string.uuid').describe(
          "The group SIMCardGroup identification. This attribute can be <code>null</code> when it's present in an associated resource.",
        ),
        'status?': type(
          "'registering' | 'enabling' | 'enabled' | 'disabling' | 'disabled' | 'data_limit_exceeded'",
        ).describe(
          'The current status of the SIM card. It will be one of the following: <br/>\n<ul>\n <li><code>registering</code> - the card is being registered</li>\n <li><code>enabling</code> - the card is being enabled</li>\n <li><code>enabled</code> - the card is enabled and ready for use</li>\n <li><code>disabling</code> - the card is being disabled</li>\n <li><code>disabled</code> - the card has been disabled and cannot be used</li>\n <li><code>data_limit_exceeded</code> - the card has exceeded its data consumption limit</li>\n</ul>\nTransitioning between the enabled and disabled states may take a period of time.\n',
        ),
        'tags?': type('string[]').describe('Searchable tags associated with the SIM card'),
        'updated_at?': type('string').describe(
          'ISO 8601 formatted date-time indicating when the resource was updated.',
        ),
      }),
    )
    .output(type({ 'data?': SIMCardSchema }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSimCardsIdActionsDisable: t.procedure
    .input(type({ id: 'string.uuid' }))
    .output(type({ 'data?': SimpleSIMCardSchema }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSimCardsIdActionsEnable: t.procedure
    .input(type({ id: 'string.uuid' }))
    .output(type({ 'data?': SimpleSIMCardSchema }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSimCardsIdActionsSetStandby: t.procedure
    .input(type({ id: 'string.uuid' }))
    .output(type({ 'data?': SimpleSIMCardSchema }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSimCardsSimCardIdNetworkPreferences: t.procedure
    .input(type({ sim_card_id: 'string.uuid', 'include_ota_updates?': 'boolean' }))
    .output(type({ 'data?': SIMCardNetworkPreferenceWithOTAUpdatesSchema }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putSimCardsSimCardIdNetworkPreferences: t.procedure
    .input(
      type({
        sim_card_id: 'string.uuid',
        'mobile_operator_networks_preferences?': type(MobileOperatorNetworkPreferencesRequestSchema)
          .array()
          .describe(
            'A list of mobile operator networks and the priority that should be applied when the SIM is connecting to the network.',
          ),
      }),
    )
    .output(type({ 'data?': SIMCardNetworkPreferenceWithOTAUpdatesSchema }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteSimCardsSimCardIdNetworkPreferences: t.procedure
    .input(type({ sim_card_id: 'string.uuid' }))
    .output(type({ 'data?': SIMCardNetworkPreferenceWithOTAUpdatesSchema }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSimCardsSimCardIdPublicIp: t.procedure
    .input(type({ sim_card_id: 'string.uuid' }))
    .output(type({ 'data?': SIMCardPublicIPSchema }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSimCardsSimCardIdPublicIp: t.procedure
    .input(type({ sim_card_id: 'string.uuid' }))
    .output(type({ 'data?': SIMCardPublicIPSchema }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteSimCardsSimCardIdPublicIp: t.procedure
    .input(type({ sim_card_id: 'string.uuid' }))
    .output(type({ 'data?': SIMCardPublicIPSchema }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSimCardsSimCardIdWirelessConnectivityLogs: t.procedure
    .input(
      type({
        'page[number]?': 'number.integer >= 1',
        'page[size]?': 'number.integer >= 1 & number.integer <= 250',
        sim_card_id: 'string.uuid',
      }),
    )
    .output(
      type({ 'data?': type(WirelessConnectivityLogSchema).array(), 'meta?': PaginationMetaSchema }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
