import { useQuery, useMutation, mutationOptions } from '@tanstack/vue-query'
import type {
  UseQueryOptions,
  QueryFunctionContext,
  UseMutationOptions,
  QueryClient,
} from '@tanstack/vue-query'
import { computed, toValue } from 'vue'
import type { MaybeRefOrGetter } from 'vue'
import { client } from '../lib'

export function getActionsKey() {
  return ['actions'] as const
}

export function getAddressesKey() {
  return ['addresses'] as const
}

export function getAuthenticationProvidersKey() {
  return ['authentication_providers'] as const
}

export function getAvailablePhoneNumberBlocksKey() {
  return ['available_phone_number_blocks'] as const
}

export function getAvailablePhoneNumbersKey() {
  return ['available_phone_numbers'] as const
}

export function getBalanceKey() {
  return ['balance'] as const
}

export function getBillingGroupsKey() {
  return ['billing_groups'] as const
}

export function getCallControlApplicationsKey() {
  return ['call_control_applications'] as const
}

export function getCallEventsKey() {
  return ['call_events'] as const
}

export function getCallsKey() {
  return ['calls'] as const
}

export function getCommentsKey() {
  return ['comments'] as const
}

export function getConferencesKey() {
  return ['conferences'] as const
}

export function getConnectionsKey() {
  return ['connections'] as const
}

export function getCredentialConnectionsKey() {
  return ['credential_connections'] as const
}

export function getDetailRecordsKey() {
  return ['detail_records'] as const
}

export function getDocumentLinksKey() {
  return ['document_links'] as const
}

export function getDocumentsKey() {
  return ['documents'] as const
}

export function getFaxApplicationsKey() {
  return ['fax_applications'] as const
}

export function getFaxesKey() {
  return ['faxes'] as const
}

export function getFqdnConnectionsKey() {
  return ['fqdn_connections'] as const
}

export function getFqdnsKey() {
  return ['fqdns'] as const
}

export function getInventoryCoverageKey() {
  return ['inventory_coverage'] as const
}

export function getIpConnectionsKey() {
  return ['ip_connections'] as const
}

export function getIpsKey() {
  return ['ips'] as const
}

export function getLedgerBillingGroupReportsKey() {
  return ['ledger_billing_group_reports'] as const
}

export function getManagedAccountsKey() {
  return ['managed_accounts'] as const
}

export function getMediaKey() {
  return ['media'] as const
}

export function getMessageDetailRecordsKey() {
  return ['message_detail_records'] as const
}

export function getMessagesKey() {
  return ['messages'] as const
}

export function getMessagingHostedNumberOrdersKey() {
  return ['messaging_hosted_number_orders'] as const
}

export function getMessagingHostedNumbersKey() {
  return ['messaging_hosted_numbers'] as const
}

export function getMessagingProfileMetricsKey() {
  return ['messaging_profile_metrics'] as const
}

export function getMessagingProfilesKey() {
  return ['messaging_profiles'] as const
}

export function getMessagingUrlDomainsKey() {
  return ['messaging_url_domains'] as const
}

export function getMobileOperatorNetworksKey() {
  return ['mobile_operator_networks'] as const
}

export function getNotificationChannelsKey() {
  return ['notification_channels'] as const
}

export function getNotificationEventConditionsKey() {
  return ['notification_event_conditions'] as const
}

export function getNotificationEventsKey() {
  return ['notification_events'] as const
}

export function getNotificationProfilesKey() {
  return ['notification_profiles'] as const
}

export function getNotificationSettingsKey() {
  return ['notification_settings'] as const
}

export function getNumberBlockOrdersKey() {
  return ['number_block_orders'] as const
}

export function getNumberLookupKey() {
  return ['number_lookup'] as const
}

export function getNumberOrderDocumentsKey() {
  return ['number_order_documents'] as const
}

export function getNumberOrderPhoneNumbersKey() {
  return ['number_order_phone_numbers'] as const
}

export function getNumberOrdersKey() {
  return ['number_orders'] as const
}

export function getNumberReservationsKey() {
  return ['number_reservations'] as const
}

export function getOtaUpdatesKey() {
  return ['ota_updates'] as const
}

export function getOutboundVoiceProfilesKey() {
  return ['outbound_voice_profiles'] as const
}

export function getPhoneNumberBlocksKey() {
  return ['phone_number_blocks'] as const
}

export function getPhoneNumbersKey() {
  return ['phone_numbers'] as const
}

export function getPortabilityChecksKey() {
  return ['portability_checks'] as const
}

export function getPortingOrdersKey() {
  return ['porting_orders'] as const
}

export function getPortingPhoneNumbersKey() {
  return ['porting_phone_numbers'] as const
}

export function getPortoutsKey() {
  return ['portouts'] as const
}

export function getPrivateWirelessGatewaysKey() {
  return ['private_wireless_gateways'] as const
}

export function getQueuesKey() {
  return ['queues'] as const
}

export function getRecordingsKey() {
  return ['recordings'] as const
}

export function getReportsKey() {
  return ['reports'] as const
}

export function getRequirementTypesKey() {
  return ['requirement_types'] as const
}

export function getRequirementsKey() {
  return ['requirements'] as const
}

export function getRoomParticipantsKey() {
  return ['room_participants'] as const
}

export function getRoomSessionsKey() {
  return ['room_sessions'] as const
}

export function getRoomsKey() {
  return ['rooms'] as const
}

export function getShortCodesKey() {
  return ['short_codes'] as const
}

export function getSimCardGroupActionsKey() {
  return ['sim_card_group_actions'] as const
}

export function getSimCardGroupsKey() {
  return ['sim_card_groups'] as const
}

export function getSimCardOrderPreviewKey() {
  return ['sim_card_order_preview'] as const
}

export function getSimCardOrdersKey() {
  return ['sim_card_orders'] as const
}

export function getSimCardsKey() {
  return ['sim_cards'] as const
}

export function getSubNumberOrdersKey() {
  return ['sub_number_orders'] as const
}

export function getTelephonyCredentialsKey() {
  return ['telephony_credentials'] as const
}

export function getTexmlApplicationsKey() {
  return ['texml_applications'] as const
}

export function getVerificationsKey() {
  return ['verifications'] as const
}

export function getVerifyProfilesKey() {
  return ['verify_profiles'] as const
}

export function getWebhookDeliveriesKey() {
  return ['webhook_deliveries'] as const
}

export function getWhatsappContactsKey() {
  return ['whatsapp_contacts'] as const
}

export function getWhatsappDetailRecordReportsKey() {
  return ['whatsapp_detail_record_reports'] as const
}

export function getWhatsappMediaKey() {
  return ['whatsapp_media'] as const
}

export function getWhatsappMessagesKey() {
  return ['whatsapp_messages'] as const
}

export function getWhatsappUsageAggregationsKey() {
  return ['whatsapp_usage_aggregations'] as const
}

export function getWhatsappUsersKey() {
  return ['whatsapp_users'] as const
}

export function getWirelessKey() {
  return ['wireless'] as const
}

export function getPostActionsBulkTelephonyCredentialsMutationKey() {
  return ['actions', '/actions/bulk/telephony_credentials', 'POST'] as const
}

export function getPostActionsBulkTelephonyCredentialsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.actions.bulk.telephony_credentials.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.actions.bulk.telephony_credentials.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.actions.bulk.telephony_credentials.post>[0]
      options?: Parameters<typeof client.actions.bulk.telephony_credentials.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostActionsBulkTelephonyCredentialsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.actions.bulk.telephony_credentials.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostActionsBulkTelephonyCredentials<
  TError = Exclude<
    Awaited<ReturnType<typeof client.actions.bulk.telephony_credentials.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.actions.bulk.telephony_credentials.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.actions.bulk.telephony_credentials.post>[0]
            options?: Parameters<typeof client.actions.bulk.telephony_credentials.post>[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostActionsBulkTelephonyCredentialsMutationOptions<
    TError,
    TOnMutateResult
  >()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDeleteActionsBulkTelephonyCredentialsMutationKey() {
  return ['actions', '/actions/bulk/telephony_credentials', 'DELETE'] as const
}

export function getDeleteActionsBulkTelephonyCredentialsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.actions.bulk.telephony_credentials.delete>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.actions.bulk.telephony_credentials.delete>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<typeof client.actions.bulk.telephony_credentials.delete>[0]
      options: Parameters<typeof client.actions.bulk.telephony_credentials.delete>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteActionsBulkTelephonyCredentialsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.actions.bulk.telephony_credentials.delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteActionsBulkTelephonyCredentials<
  TError = Exclude<
    Awaited<ReturnType<typeof client.actions.bulk.telephony_credentials.delete>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.actions.bulk.telephony_credentials.delete>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<typeof client.actions.bulk.telephony_credentials.delete>[0]
            options: Parameters<typeof client.actions.bulk.telephony_credentials.delete>[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteActionsBulkTelephonyCredentialsMutationOptions<
    TError,
    TOnMutateResult
  >()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPatchActionsBulkTelephonyCredentialsMutationKey() {
  return ['actions', '/actions/bulk/telephony_credentials', 'PATCH'] as const
}

export function getPatchActionsBulkTelephonyCredentialsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.actions.bulk.telephony_credentials.patch>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.actions.bulk.telephony_credentials.patch>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.actions.bulk.telephony_credentials.patch>[0]
      options: Parameters<typeof client.actions.bulk.telephony_credentials.patch>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchActionsBulkTelephonyCredentialsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.actions.bulk.telephony_credentials.patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchActionsBulkTelephonyCredentials<
  TError = Exclude<
    Awaited<ReturnType<typeof client.actions.bulk.telephony_credentials.patch>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.actions.bulk.telephony_credentials.patch>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.actions.bulk.telephony_credentials.patch>[0]
            options: Parameters<typeof client.actions.bulk.telephony_credentials.patch>[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPatchActionsBulkTelephonyCredentialsMutationOptions<
    TError,
    TOnMutateResult
  >()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPutActionsNetworkPreferencesSimCardsMutationKey() {
  return ['actions', '/actions/network_preferences/sim_cards', 'PUT'] as const
}

export function getPutActionsNetworkPreferencesSimCardsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.actions.network_preferences.sim_cards.put>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.actions.network_preferences.sim_cards.put>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.actions.network_preferences.sim_cards.put>[0]
      options?: Parameters<typeof client.actions.network_preferences.sim_cards.put>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutActionsNetworkPreferencesSimCardsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.actions.network_preferences.sim_cards.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutActionsNetworkPreferencesSimCards<
  TError = Exclude<
    Awaited<ReturnType<typeof client.actions.network_preferences.sim_cards.put>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.actions.network_preferences.sim_cards.put>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.actions.network_preferences.sim_cards.put>[0]
            options?: Parameters<typeof client.actions.network_preferences.sim_cards.put>[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutActionsNetworkPreferencesSimCardsMutationOptions<
    TError,
    TOnMutateResult
  >()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostActionsRegisterSimCardsMutationKey() {
  return ['actions', '/actions/register/sim_cards', 'POST'] as const
}

export function getPostActionsRegisterSimCardsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.actions.register.sim_cards.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.actions.register.sim_cards.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.actions.register.sim_cards.post>[0]
      options?: Parameters<typeof client.actions.register.sim_cards.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostActionsRegisterSimCardsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.actions.register.sim_cards.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostActionsRegisterSimCards<
  TError = Exclude<
    Awaited<ReturnType<typeof client.actions.register.sim_cards.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.actions.register.sim_cards.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.actions.register.sim_cards.post>[0]
            options?: Parameters<typeof client.actions.register.sim_cards.post>[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostActionsRegisterSimCardsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostActionsActionTelephonyCredentialsMutationKey() {
  return ['actions', '/actions/{action}/telephony_credentials', 'POST'] as const
}

export function getPostActionsActionTelephonyCredentialsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.actions>['telephony_credentials']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.actions>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.actions>['telephony_credentials']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.actions>['telephony_credentials']['post']>[0]
      options: Parameters<ReturnType<typeof client.actions>['telephony_credentials']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostActionsActionTelephonyCredentialsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .actions(toValue(params))
        .telephony_credentials.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostActionsActionTelephonyCredentials<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.actions>['telephony_credentials']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.actions>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.actions>['telephony_credentials']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.actions>['telephony_credentials']['post']>[0]
            options: Parameters<
              ReturnType<typeof client.actions>['telephony_credentials']['post']
            >[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostActionsActionTelephonyCredentialsMutationOptions<
    TError,
    TOnMutateResult
  >(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getAddressesQueryKey(options?: Parameters<typeof client.addresses.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['addresses', '/addresses', keyArgs] as const
}

export function getAddressesQueryOptions(options?: Parameters<typeof client.addresses.get>[0]) {
  return {
    queryKey: getAddressesQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.addresses.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useAddresses<
  TData = Extract<Awaited<ReturnType<typeof client.addresses.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.addresses.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.addresses.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.addresses.get>>, { error: null }>['data'],
          ReturnType<typeof getAddressesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.addresses.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getAddressesQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.addresses.get({
          ...clientOptions,
          fetch: { ...clientOptions?.fetch, signal },
        })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPostAddressesMutationKey() {
  return ['addresses', '/addresses', 'POST'] as const
}

export function getPostAddressesMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.addresses.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.addresses.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.addresses.post>[0]
      options?: Parameters<typeof client.addresses.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAddressesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.addresses.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostAddresses<
  TError = Exclude<Awaited<ReturnType<typeof client.addresses.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.addresses.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.addresses.post>[0]
            options?: Parameters<typeof client.addresses.post>[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostAddressesMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostAddressesActionsValidateMutationKey() {
  return ['addresses', '/addresses/actions/validate', 'POST'] as const
}

export function getPostAddressesActionsValidateMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.addresses.actions.validate.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.addresses.actions.validate.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.addresses.actions.validate.post>[0]
      options?: Parameters<typeof client.addresses.actions.validate.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAddressesActionsValidateMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.addresses.actions.validate.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostAddressesActionsValidate<
  TError = Exclude<
    Awaited<ReturnType<typeof client.addresses.actions.validate.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.addresses.actions.validate.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.addresses.actions.validate.post>[0]
            options?: Parameters<typeof client.addresses.actions.validate.post>[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostAddressesActionsValidateMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getAddressesIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.addresses>[0]>,
) {
  return ['addresses', '/addresses/{id}', toValue(params)] as const
}

export function getAddressesIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.addresses>[0]>,
  options?: Parameters<ReturnType<typeof client.addresses>['get']>[0],
) {
  return {
    queryKey: computed(() => getAddressesIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .addresses(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useAddressesId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.addresses>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.addresses>['get']>>['error'], null>,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.addresses>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.addresses>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.addresses>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getAddressesIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.addresses>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getAddressesIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .addresses(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getDeleteAddressesIdMutationKey() {
  return ['addresses', '/addresses/{id}', 'DELETE'] as const
}

export function getDeleteAddressesIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.addresses>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.addresses>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.addresses>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.addresses>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.addresses>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteAddressesIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.addresses(toValue(params)).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteAddressesId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.addresses>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.addresses>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.addresses>['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.addresses>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.addresses>['delete']>[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteAddressesIdMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getAuthenticationProvidersQueryKey(
  options?: Parameters<typeof client.authentication_providers.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['authentication_providers', '/authentication_providers', keyArgs] as const
}

export function getAuthenticationProvidersQueryOptions(
  options?: Parameters<typeof client.authentication_providers.get>[0],
) {
  return {
    queryKey: getAuthenticationProvidersQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.authentication_providers.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useAuthenticationProviders<
  TData = Extract<
    Awaited<ReturnType<typeof client.authentication_providers.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.authentication_providers.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.authentication_providers.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.authentication_providers.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getAuthenticationProvidersQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.authentication_providers.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getAuthenticationProvidersQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.authentication_providers.get({
          ...clientOptions,
          fetch: { ...clientOptions?.fetch, signal },
        })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPostAuthenticationProvidersMutationKey() {
  return ['authentication_providers', '/authentication_providers', 'POST'] as const
}

export function getPostAuthenticationProvidersMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.authentication_providers.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.authentication_providers.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.authentication_providers.post>[0]
      options?: Parameters<typeof client.authentication_providers.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAuthenticationProvidersMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.authentication_providers.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostAuthenticationProviders<
  TError = Exclude<Awaited<ReturnType<typeof client.authentication_providers.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.authentication_providers.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.authentication_providers.post>[0]
            options?: Parameters<typeof client.authentication_providers.post>[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostAuthenticationProvidersMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getAuthenticationProvidersIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.authentication_providers>[0]>,
) {
  return ['authentication_providers', '/authentication_providers/{id}', toValue(params)] as const
}

export function getAuthenticationProvidersIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.authentication_providers>[0]>,
  options?: Parameters<ReturnType<typeof client.authentication_providers>['get']>[0],
) {
  return {
    queryKey: computed(() => getAuthenticationProvidersIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .authentication_providers(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useAuthenticationProvidersId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.authentication_providers>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.authentication_providers>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.authentication_providers>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.authentication_providers>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.authentication_providers>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getAuthenticationProvidersIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.authentication_providers>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getAuthenticationProvidersIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .authentication_providers(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getDeleteAuthenticationProvidersIdMutationKey() {
  return ['authentication_providers', '/authentication_providers/{id}', 'DELETE'] as const
}

export function getDeleteAuthenticationProvidersIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.authentication_providers>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.authentication_providers>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.authentication_providers>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.authentication_providers>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.authentication_providers>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteAuthenticationProvidersIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .authentication_providers(toValue(params))
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteAuthenticationProvidersId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.authentication_providers>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.authentication_providers>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.authentication_providers>['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.authentication_providers>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.authentication_providers>['delete']>[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteAuthenticationProvidersIdMutationOptions<
    TError,
    TOnMutateResult
  >(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPatchAuthenticationProvidersIdMutationKey() {
  return ['authentication_providers', '/authentication_providers/{id}', 'PATCH'] as const
}

export function getPatchAuthenticationProvidersIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.authentication_providers>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.authentication_providers>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.authentication_providers>['patch']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.authentication_providers>['patch']>[0]
      options?: Parameters<ReturnType<typeof client.authentication_providers>['patch']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchAuthenticationProvidersIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .authentication_providers(toValue(params))
        .patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchAuthenticationProvidersId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.authentication_providers>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.authentication_providers>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.authentication_providers>['patch']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.authentication_providers>['patch']>[0]
            options?: Parameters<ReturnType<typeof client.authentication_providers>['patch']>[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPatchAuthenticationProvidersIdMutationOptions<
    TError,
    TOnMutateResult
  >(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getAvailablePhoneNumberBlocksQueryKey(
  options?: Parameters<typeof client.available_phone_number_blocks.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['available_phone_number_blocks', '/available_phone_number_blocks', keyArgs] as const
}

export function getAvailablePhoneNumberBlocksQueryOptions(
  options?: Parameters<typeof client.available_phone_number_blocks.get>[0],
) {
  return {
    queryKey: getAvailablePhoneNumberBlocksQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.available_phone_number_blocks.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useAvailablePhoneNumberBlocks<
  TData = Extract<
    Awaited<ReturnType<typeof client.available_phone_number_blocks.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.available_phone_number_blocks.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.available_phone_number_blocks.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.available_phone_number_blocks.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getAvailablePhoneNumberBlocksQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.available_phone_number_blocks.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getAvailablePhoneNumberBlocksQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.available_phone_number_blocks.get({
          ...clientOptions,
          fetch: { ...clientOptions?.fetch, signal },
        })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getAvailablePhoneNumbersQueryKey(
  options?: Parameters<typeof client.available_phone_numbers.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['available_phone_numbers', '/available_phone_numbers', keyArgs] as const
}

export function getAvailablePhoneNumbersQueryOptions(
  options?: Parameters<typeof client.available_phone_numbers.get>[0],
) {
  return {
    queryKey: getAvailablePhoneNumbersQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.available_phone_numbers.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useAvailablePhoneNumbers<
  TData = Extract<
    Awaited<ReturnType<typeof client.available_phone_numbers.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.available_phone_numbers.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.available_phone_numbers.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.available_phone_numbers.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getAvailablePhoneNumbersQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.available_phone_numbers.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getAvailablePhoneNumbersQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.available_phone_numbers.get({
          ...clientOptions,
          fetch: { ...clientOptions?.fetch, signal },
        })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getBalanceQueryKey() {
  return ['balance', '/balance'] as const
}

export function getBalanceQueryOptions(options?: Parameters<typeof client.balance.get>[0]) {
  return {
    queryKey: getBalanceQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.balance.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useBalance<
  TData = Extract<Awaited<ReturnType<typeof client.balance.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.balance.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.balance.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.balance.get>>, { error: null }>['data'],
          ReturnType<typeof getBalanceQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.balance.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getBalanceQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.balance.get({
          ...clientOptions,
          fetch: { ...clientOptions?.fetch, signal },
        })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getBillingGroupsQueryKey(
  options?: Parameters<typeof client.billing_groups.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['billing_groups', '/billing_groups', keyArgs] as const
}

export function getBillingGroupsQueryOptions(
  options?: Parameters<typeof client.billing_groups.get>[0],
) {
  return {
    queryKey: getBillingGroupsQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.billing_groups.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useBillingGroups<
  TData = Extract<Awaited<ReturnType<typeof client.billing_groups.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.billing_groups.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.billing_groups.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.billing_groups.get>>, { error: null }>['data'],
          ReturnType<typeof getBillingGroupsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.billing_groups.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getBillingGroupsQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.billing_groups.get({
          ...clientOptions,
          fetch: { ...clientOptions?.fetch, signal },
        })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPostBillingGroupsMutationKey() {
  return ['billing_groups', '/billing_groups', 'POST'] as const
}

export function getPostBillingGroupsMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.billing_groups.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.billing_groups.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.billing_groups.post>[0]
      options?: Parameters<typeof client.billing_groups.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostBillingGroupsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.billing_groups.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostBillingGroups<
  TError = Exclude<Awaited<ReturnType<typeof client.billing_groups.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.billing_groups.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.billing_groups.post>[0]
            options?: Parameters<typeof client.billing_groups.post>[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostBillingGroupsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getBillingGroupsIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.billing_groups>[0]>,
) {
  return ['billing_groups', '/billing_groups/{id}', toValue(params)] as const
}

export function getBillingGroupsIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.billing_groups>[0]>,
  options?: Parameters<ReturnType<typeof client.billing_groups>['get']>[0],
) {
  return {
    queryKey: computed(() => getBillingGroupsIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .billing_groups(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useBillingGroupsId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.billing_groups>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.billing_groups>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.billing_groups>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.billing_groups>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.billing_groups>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getBillingGroupsIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.billing_groups>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getBillingGroupsIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .billing_groups(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getDeleteBillingGroupsIdMutationKey() {
  return ['billing_groups', '/billing_groups/{id}', 'DELETE'] as const
}

export function getDeleteBillingGroupsIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.billing_groups>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.billing_groups>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.billing_groups>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.billing_groups>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.billing_groups>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteBillingGroupsIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.billing_groups(toValue(params)).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteBillingGroupsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.billing_groups>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.billing_groups>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.billing_groups>['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.billing_groups>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.billing_groups>['delete']>[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteBillingGroupsIdMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPatchBillingGroupsIdMutationKey() {
  return ['billing_groups', '/billing_groups/{id}', 'PATCH'] as const
}

export function getPatchBillingGroupsIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.billing_groups>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.billing_groups>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.billing_groups>['patch']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.billing_groups>['patch']>[0]
      options?: Parameters<ReturnType<typeof client.billing_groups>['patch']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchBillingGroupsIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.billing_groups(toValue(params)).patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchBillingGroupsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.billing_groups>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.billing_groups>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.billing_groups>['patch']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.billing_groups>['patch']>[0]
            options?: Parameters<ReturnType<typeof client.billing_groups>['patch']>[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPatchBillingGroupsIdMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getCallControlApplicationsQueryKey(
  options?: Parameters<typeof client.call_control_applications.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['call_control_applications', '/call_control_applications', keyArgs] as const
}

export function getCallControlApplicationsQueryOptions(
  options?: Parameters<typeof client.call_control_applications.get>[0],
) {
  return {
    queryKey: getCallControlApplicationsQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.call_control_applications.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useCallControlApplications<
  TData = Extract<
    Awaited<ReturnType<typeof client.call_control_applications.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.call_control_applications.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.call_control_applications.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.call_control_applications.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getCallControlApplicationsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.call_control_applications.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getCallControlApplicationsQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.call_control_applications.get({
          ...clientOptions,
          fetch: { ...clientOptions?.fetch, signal },
        })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPostCallControlApplicationsMutationKey() {
  return ['call_control_applications', '/call_control_applications', 'POST'] as const
}

export function getPostCallControlApplicationsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.call_control_applications.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.call_control_applications.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.call_control_applications.post>[0]
      options?: Parameters<typeof client.call_control_applications.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostCallControlApplicationsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.call_control_applications.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostCallControlApplications<
  TError = Exclude<
    Awaited<ReturnType<typeof client.call_control_applications.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.call_control_applications.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.call_control_applications.post>[0]
            options?: Parameters<typeof client.call_control_applications.post>[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostCallControlApplicationsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getCallControlApplicationsIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.call_control_applications>[0]>,
) {
  return ['call_control_applications', '/call_control_applications/{id}', toValue(params)] as const
}

export function getCallControlApplicationsIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.call_control_applications>[0]>,
  options?: Parameters<ReturnType<typeof client.call_control_applications>['get']>[0],
) {
  return {
    queryKey: computed(() => getCallControlApplicationsIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .call_control_applications(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useCallControlApplicationsId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.call_control_applications>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.call_control_applications>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.call_control_applications>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.call_control_applications>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.call_control_applications>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getCallControlApplicationsIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.call_control_applications>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getCallControlApplicationsIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .call_control_applications(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getDeleteCallControlApplicationsIdMutationKey() {
  return ['call_control_applications', '/call_control_applications/{id}', 'DELETE'] as const
}

export function getDeleteCallControlApplicationsIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.call_control_applications>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.call_control_applications>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.call_control_applications>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.call_control_applications>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.call_control_applications>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteCallControlApplicationsIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .call_control_applications(toValue(params))
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteCallControlApplicationsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.call_control_applications>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.call_control_applications>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.call_control_applications>['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.call_control_applications>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.call_control_applications>['delete']>[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteCallControlApplicationsIdMutationOptions<
    TError,
    TOnMutateResult
  >(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPatchCallControlApplicationsIdMutationKey() {
  return ['call_control_applications', '/call_control_applications/{id}', 'PATCH'] as const
}

export function getPatchCallControlApplicationsIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.call_control_applications>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.call_control_applications>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.call_control_applications>['patch']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.call_control_applications>['patch']>[0]
      options?: Parameters<ReturnType<typeof client.call_control_applications>['patch']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchCallControlApplicationsIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .call_control_applications(toValue(params))
        .patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchCallControlApplicationsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.call_control_applications>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.call_control_applications>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.call_control_applications>['patch']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.call_control_applications>['patch']>[0]
            options?: Parameters<ReturnType<typeof client.call_control_applications>['patch']>[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPatchCallControlApplicationsIdMutationOptions<
    TError,
    TOnMutateResult
  >(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getCallEventsQueryKey(options?: Parameters<typeof client.call_events.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['call_events', '/call_events', keyArgs] as const
}

export function getCallEventsQueryOptions(options?: Parameters<typeof client.call_events.get>[0]) {
  return {
    queryKey: getCallEventsQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.call_events.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useCallEvents<
  TData = Extract<Awaited<ReturnType<typeof client.call_events.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.call_events.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.call_events.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.call_events.get>>, { error: null }>['data'],
          ReturnType<typeof getCallEventsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.call_events.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getCallEventsQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.call_events.get({
          ...clientOptions,
          fetch: { ...clientOptions?.fetch, signal },
        })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPostCallsMutationKey() {
  return ['calls', '/calls', 'POST'] as const
}

export function getPostCallsMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.calls.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.calls.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.calls.post>[0]
      options?: Parameters<typeof client.calls.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostCallsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.calls.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostCalls<
  TError = Exclude<Awaited<ReturnType<typeof client.calls.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.calls.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.calls.post>[0]
            options?: Parameters<typeof client.calls.post>[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostCallsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getCallsCallControlIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.calls>[0]>,
) {
  return ['calls', '/calls/{call_control_id}', toValue(params)] as const
}

export function getCallsCallControlIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.calls>[0]>,
  options?: Parameters<ReturnType<typeof client.calls>['get']>[0],
) {
  return {
    queryKey: computed(() => getCallsCallControlIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .calls(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useCallsCallControlId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.calls>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.calls>['get']>>['error'], null>,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.calls>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.calls>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.calls>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getCallsCallControlIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.calls>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getCallsCallControlIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .calls(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPostCallsCallControlIdActionsAnswerMutationKey() {
  return ['calls', '/calls/{call_control_id}/actions/answer', 'POST'] as const
}

export function getPostCallsCallControlIdActionsAnswerMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.calls>['actions']['answer']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.calls>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.calls>['actions']['answer']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.calls>['actions']['answer']['post']>[0]
      options?: Parameters<ReturnType<typeof client.calls>['actions']['answer']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostCallsCallControlIdActionsAnswerMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.calls(toValue(params)).actions.answer.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostCallsCallControlIdActionsAnswer<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.calls>['actions']['answer']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.calls>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.calls>['actions']['answer']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.calls>['actions']['answer']['post']>[0]
            options?: Parameters<ReturnType<typeof client.calls>['actions']['answer']['post']>[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostCallsCallControlIdActionsAnswerMutationOptions<
    TError,
    TOnMutateResult
  >(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostCallsCallControlIdActionsBridgeMutationKey() {
  return ['calls', '/calls/{call_control_id}/actions/bridge', 'POST'] as const
}

export function getPostCallsCallControlIdActionsBridgeMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.calls>['actions']['bridge']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.calls>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.calls>['actions']['bridge']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.calls>['actions']['bridge']['post']>[0]
      options?: Parameters<ReturnType<typeof client.calls>['actions']['bridge']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostCallsCallControlIdActionsBridgeMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.calls(toValue(params)).actions.bridge.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostCallsCallControlIdActionsBridge<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.calls>['actions']['bridge']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.calls>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.calls>['actions']['bridge']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.calls>['actions']['bridge']['post']>[0]
            options?: Parameters<ReturnType<typeof client.calls>['actions']['bridge']['post']>[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostCallsCallControlIdActionsBridgeMutationOptions<
    TError,
    TOnMutateResult
  >(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostCallsCallControlIdActionsEnqueueMutationKey() {
  return ['calls', '/calls/{call_control_id}/actions/enqueue', 'POST'] as const
}

export function getPostCallsCallControlIdActionsEnqueueMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.calls>['actions']['enqueue']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.calls>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.calls>['actions']['enqueue']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.calls>['actions']['enqueue']['post']>[0]
      options?: Parameters<ReturnType<typeof client.calls>['actions']['enqueue']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostCallsCallControlIdActionsEnqueueMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .calls(toValue(params))
        .actions.enqueue.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostCallsCallControlIdActionsEnqueue<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.calls>['actions']['enqueue']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.calls>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.calls>['actions']['enqueue']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.calls>['actions']['enqueue']['post']>[0]
            options?: Parameters<ReturnType<typeof client.calls>['actions']['enqueue']['post']>[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostCallsCallControlIdActionsEnqueueMutationOptions<
    TError,
    TOnMutateResult
  >(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostCallsCallControlIdActionsForkStartMutationKey() {
  return ['calls', '/calls/{call_control_id}/actions/fork_start', 'POST'] as const
}

export function getPostCallsCallControlIdActionsForkStartMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.calls>['actions']['fork_start']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.calls>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.calls>['actions']['fork_start']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.calls>['actions']['fork_start']['post']>[0]
      options?: Parameters<ReturnType<typeof client.calls>['actions']['fork_start']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostCallsCallControlIdActionsForkStartMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .calls(toValue(params))
        .actions.fork_start.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostCallsCallControlIdActionsForkStart<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.calls>['actions']['fork_start']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.calls>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.calls>['actions']['fork_start']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.calls>['actions']['fork_start']['post']>[0]
            options?: Parameters<
              ReturnType<typeof client.calls>['actions']['fork_start']['post']
            >[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostCallsCallControlIdActionsForkStartMutationOptions<
    TError,
    TOnMutateResult
  >(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostCallsCallControlIdActionsForkStopMutationKey() {
  return ['calls', '/calls/{call_control_id}/actions/fork_stop', 'POST'] as const
}

export function getPostCallsCallControlIdActionsForkStopMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.calls>['actions']['fork_stop']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.calls>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.calls>['actions']['fork_stop']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.calls>['actions']['fork_stop']['post']>[0]
      options?: Parameters<ReturnType<typeof client.calls>['actions']['fork_stop']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostCallsCallControlIdActionsForkStopMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .calls(toValue(params))
        .actions.fork_stop.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostCallsCallControlIdActionsForkStop<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.calls>['actions']['fork_stop']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.calls>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.calls>['actions']['fork_stop']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.calls>['actions']['fork_stop']['post']>[0]
            options?: Parameters<ReturnType<typeof client.calls>['actions']['fork_stop']['post']>[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostCallsCallControlIdActionsForkStopMutationOptions<
    TError,
    TOnMutateResult
  >(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostCallsCallControlIdActionsGatherStopMutationKey() {
  return ['calls', '/calls/{call_control_id}/actions/gather_stop', 'POST'] as const
}

export function getPostCallsCallControlIdActionsGatherStopMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.calls>['actions']['gather_stop']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.calls>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.calls>['actions']['gather_stop']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.calls>['actions']['gather_stop']['post']>[0]
      options?: Parameters<ReturnType<typeof client.calls>['actions']['gather_stop']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostCallsCallControlIdActionsGatherStopMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .calls(toValue(params))
        .actions.gather_stop.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostCallsCallControlIdActionsGatherStop<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.calls>['actions']['gather_stop']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.calls>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.calls>['actions']['gather_stop']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.calls>['actions']['gather_stop']['post']>[0]
            options?: Parameters<
              ReturnType<typeof client.calls>['actions']['gather_stop']['post']
            >[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostCallsCallControlIdActionsGatherStopMutationOptions<
    TError,
    TOnMutateResult
  >(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostCallsCallControlIdActionsGatherUsingAudioMutationKey() {
  return ['calls', '/calls/{call_control_id}/actions/gather_using_audio', 'POST'] as const
}

export function getPostCallsCallControlIdActionsGatherUsingAudioMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.calls>['actions']['gather_using_audio']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.calls>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.calls>['actions']['gather_using_audio']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.calls>['actions']['gather_using_audio']['post']>[0]
      options?: Parameters<
        ReturnType<typeof client.calls>['actions']['gather_using_audio']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostCallsCallControlIdActionsGatherUsingAudioMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .calls(toValue(params))
        .actions.gather_using_audio.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostCallsCallControlIdActionsGatherUsingAudio<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.calls>['actions']['gather_using_audio']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.calls>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.calls>['actions']['gather_using_audio']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<typeof client.calls>['actions']['gather_using_audio']['post']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.calls>['actions']['gather_using_audio']['post']
            >[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostCallsCallControlIdActionsGatherUsingAudioMutationOptions<
    TError,
    TOnMutateResult
  >(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostCallsCallControlIdActionsGatherUsingSpeakMutationKey() {
  return ['calls', '/calls/{call_control_id}/actions/gather_using_speak', 'POST'] as const
}

export function getPostCallsCallControlIdActionsGatherUsingSpeakMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.calls>['actions']['gather_using_speak']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.calls>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.calls>['actions']['gather_using_speak']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.calls>['actions']['gather_using_speak']['post']>[0]
      options?: Parameters<
        ReturnType<typeof client.calls>['actions']['gather_using_speak']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostCallsCallControlIdActionsGatherUsingSpeakMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .calls(toValue(params))
        .actions.gather_using_speak.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostCallsCallControlIdActionsGatherUsingSpeak<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.calls>['actions']['gather_using_speak']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.calls>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.calls>['actions']['gather_using_speak']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<typeof client.calls>['actions']['gather_using_speak']['post']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.calls>['actions']['gather_using_speak']['post']
            >[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostCallsCallControlIdActionsGatherUsingSpeakMutationOptions<
    TError,
    TOnMutateResult
  >(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostCallsCallControlIdActionsHangupMutationKey() {
  return ['calls', '/calls/{call_control_id}/actions/hangup', 'POST'] as const
}

export function getPostCallsCallControlIdActionsHangupMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.calls>['actions']['hangup']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.calls>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.calls>['actions']['hangup']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.calls>['actions']['hangup']['post']>[0]
      options?: Parameters<ReturnType<typeof client.calls>['actions']['hangup']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostCallsCallControlIdActionsHangupMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.calls(toValue(params)).actions.hangup.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostCallsCallControlIdActionsHangup<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.calls>['actions']['hangup']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.calls>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.calls>['actions']['hangup']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.calls>['actions']['hangup']['post']>[0]
            options?: Parameters<ReturnType<typeof client.calls>['actions']['hangup']['post']>[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostCallsCallControlIdActionsHangupMutationOptions<
    TError,
    TOnMutateResult
  >(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostCallsCallControlIdActionsLeaveQueueMutationKey() {
  return ['calls', '/calls/{call_control_id}/actions/leave_queue', 'POST'] as const
}

export function getPostCallsCallControlIdActionsLeaveQueueMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.calls>['actions']['leave_queue']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.calls>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.calls>['actions']['leave_queue']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.calls>['actions']['leave_queue']['post']>[0]
      options?: Parameters<ReturnType<typeof client.calls>['actions']['leave_queue']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostCallsCallControlIdActionsLeaveQueueMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .calls(toValue(params))
        .actions.leave_queue.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostCallsCallControlIdActionsLeaveQueue<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.calls>['actions']['leave_queue']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.calls>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.calls>['actions']['leave_queue']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.calls>['actions']['leave_queue']['post']>[0]
            options?: Parameters<
              ReturnType<typeof client.calls>['actions']['leave_queue']['post']
            >[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostCallsCallControlIdActionsLeaveQueueMutationOptions<
    TError,
    TOnMutateResult
  >(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostCallsCallControlIdActionsPlaybackStartMutationKey() {
  return ['calls', '/calls/{call_control_id}/actions/playback_start', 'POST'] as const
}

export function getPostCallsCallControlIdActionsPlaybackStartMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.calls>['actions']['playback_start']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.calls>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.calls>['actions']['playback_start']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.calls>['actions']['playback_start']['post']>[0]
      options?: Parameters<ReturnType<typeof client.calls>['actions']['playback_start']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostCallsCallControlIdActionsPlaybackStartMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .calls(toValue(params))
        .actions.playback_start.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostCallsCallControlIdActionsPlaybackStart<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.calls>['actions']['playback_start']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.calls>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.calls>['actions']['playback_start']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<typeof client.calls>['actions']['playback_start']['post']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.calls>['actions']['playback_start']['post']
            >[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostCallsCallControlIdActionsPlaybackStartMutationOptions<
    TError,
    TOnMutateResult
  >(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostCallsCallControlIdActionsPlaybackStopMutationKey() {
  return ['calls', '/calls/{call_control_id}/actions/playback_stop', 'POST'] as const
}

export function getPostCallsCallControlIdActionsPlaybackStopMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.calls>['actions']['playback_stop']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.calls>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.calls>['actions']['playback_stop']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.calls>['actions']['playback_stop']['post']>[0]
      options?: Parameters<ReturnType<typeof client.calls>['actions']['playback_stop']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostCallsCallControlIdActionsPlaybackStopMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .calls(toValue(params))
        .actions.playback_stop.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostCallsCallControlIdActionsPlaybackStop<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.calls>['actions']['playback_stop']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.calls>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.calls>['actions']['playback_stop']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.calls>['actions']['playback_stop']['post']>[0]
            options?: Parameters<
              ReturnType<typeof client.calls>['actions']['playback_stop']['post']
            >[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostCallsCallControlIdActionsPlaybackStopMutationOptions<
    TError,
    TOnMutateResult
  >(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostCallsCallControlIdActionsRecordPauseMutationKey() {
  return ['calls', '/calls/{call_control_id}/actions/record_pause', 'POST'] as const
}

export function getPostCallsCallControlIdActionsRecordPauseMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.calls>['actions']['record_pause']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.calls>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.calls>['actions']['record_pause']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.calls>['actions']['record_pause']['post']>[0]
      options?: Parameters<ReturnType<typeof client.calls>['actions']['record_pause']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostCallsCallControlIdActionsRecordPauseMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .calls(toValue(params))
        .actions.record_pause.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostCallsCallControlIdActionsRecordPause<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.calls>['actions']['record_pause']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.calls>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.calls>['actions']['record_pause']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.calls>['actions']['record_pause']['post']>[0]
            options?: Parameters<
              ReturnType<typeof client.calls>['actions']['record_pause']['post']
            >[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostCallsCallControlIdActionsRecordPauseMutationOptions<
    TError,
    TOnMutateResult
  >(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostCallsCallControlIdActionsRecordResumeMutationKey() {
  return ['calls', '/calls/{call_control_id}/actions/record_resume', 'POST'] as const
}

export function getPostCallsCallControlIdActionsRecordResumeMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.calls>['actions']['record_resume']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.calls>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.calls>['actions']['record_resume']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.calls>['actions']['record_resume']['post']>[0]
      options?: Parameters<ReturnType<typeof client.calls>['actions']['record_resume']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostCallsCallControlIdActionsRecordResumeMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .calls(toValue(params))
        .actions.record_resume.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostCallsCallControlIdActionsRecordResume<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.calls>['actions']['record_resume']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.calls>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.calls>['actions']['record_resume']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.calls>['actions']['record_resume']['post']>[0]
            options?: Parameters<
              ReturnType<typeof client.calls>['actions']['record_resume']['post']
            >[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostCallsCallControlIdActionsRecordResumeMutationOptions<
    TError,
    TOnMutateResult
  >(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostCallsCallControlIdActionsRecordStartMutationKey() {
  return ['calls', '/calls/{call_control_id}/actions/record_start', 'POST'] as const
}

export function getPostCallsCallControlIdActionsRecordStartMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.calls>['actions']['record_start']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.calls>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.calls>['actions']['record_start']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.calls>['actions']['record_start']['post']>[0]
      options?: Parameters<ReturnType<typeof client.calls>['actions']['record_start']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostCallsCallControlIdActionsRecordStartMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .calls(toValue(params))
        .actions.record_start.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostCallsCallControlIdActionsRecordStart<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.calls>['actions']['record_start']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.calls>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.calls>['actions']['record_start']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.calls>['actions']['record_start']['post']>[0]
            options?: Parameters<
              ReturnType<typeof client.calls>['actions']['record_start']['post']
            >[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostCallsCallControlIdActionsRecordStartMutationOptions<
    TError,
    TOnMutateResult
  >(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostCallsCallControlIdActionsRecordStopMutationKey() {
  return ['calls', '/calls/{call_control_id}/actions/record_stop', 'POST'] as const
}

export function getPostCallsCallControlIdActionsRecordStopMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.calls>['actions']['record_stop']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.calls>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.calls>['actions']['record_stop']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.calls>['actions']['record_stop']['post']>[0]
      options?: Parameters<ReturnType<typeof client.calls>['actions']['record_stop']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostCallsCallControlIdActionsRecordStopMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .calls(toValue(params))
        .actions.record_stop.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostCallsCallControlIdActionsRecordStop<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.calls>['actions']['record_stop']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.calls>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.calls>['actions']['record_stop']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.calls>['actions']['record_stop']['post']>[0]
            options?: Parameters<
              ReturnType<typeof client.calls>['actions']['record_stop']['post']
            >[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostCallsCallControlIdActionsRecordStopMutationOptions<
    TError,
    TOnMutateResult
  >(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostCallsCallControlIdActionsReferMutationKey() {
  return ['calls', '/calls/{call_control_id}/actions/refer', 'POST'] as const
}

export function getPostCallsCallControlIdActionsReferMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.calls>['actions']['refer']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.calls>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.calls>['actions']['refer']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.calls>['actions']['refer']['post']>[0]
      options?: Parameters<ReturnType<typeof client.calls>['actions']['refer']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostCallsCallControlIdActionsReferMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.calls(toValue(params)).actions.refer.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostCallsCallControlIdActionsRefer<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.calls>['actions']['refer']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.calls>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.calls>['actions']['refer']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.calls>['actions']['refer']['post']>[0]
            options?: Parameters<ReturnType<typeof client.calls>['actions']['refer']['post']>[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostCallsCallControlIdActionsReferMutationOptions<
    TError,
    TOnMutateResult
  >(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostCallsCallControlIdActionsRejectMutationKey() {
  return ['calls', '/calls/{call_control_id}/actions/reject', 'POST'] as const
}

export function getPostCallsCallControlIdActionsRejectMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.calls>['actions']['reject']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.calls>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.calls>['actions']['reject']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.calls>['actions']['reject']['post']>[0]
      options?: Parameters<ReturnType<typeof client.calls>['actions']['reject']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostCallsCallControlIdActionsRejectMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.calls(toValue(params)).actions.reject.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostCallsCallControlIdActionsReject<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.calls>['actions']['reject']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.calls>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.calls>['actions']['reject']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.calls>['actions']['reject']['post']>[0]
            options?: Parameters<ReturnType<typeof client.calls>['actions']['reject']['post']>[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostCallsCallControlIdActionsRejectMutationOptions<
    TError,
    TOnMutateResult
  >(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostCallsCallControlIdActionsSendDtmfMutationKey() {
  return ['calls', '/calls/{call_control_id}/actions/send_dtmf', 'POST'] as const
}

export function getPostCallsCallControlIdActionsSendDtmfMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.calls>['actions']['send_dtmf']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.calls>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.calls>['actions']['send_dtmf']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.calls>['actions']['send_dtmf']['post']>[0]
      options?: Parameters<ReturnType<typeof client.calls>['actions']['send_dtmf']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostCallsCallControlIdActionsSendDtmfMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .calls(toValue(params))
        .actions.send_dtmf.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostCallsCallControlIdActionsSendDtmf<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.calls>['actions']['send_dtmf']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.calls>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.calls>['actions']['send_dtmf']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.calls>['actions']['send_dtmf']['post']>[0]
            options?: Parameters<ReturnType<typeof client.calls>['actions']['send_dtmf']['post']>[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostCallsCallControlIdActionsSendDtmfMutationOptions<
    TError,
    TOnMutateResult
  >(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostCallsCallControlIdActionsSpeakMutationKey() {
  return ['calls', '/calls/{call_control_id}/actions/speak', 'POST'] as const
}

export function getPostCallsCallControlIdActionsSpeakMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.calls>['actions']['speak']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.calls>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.calls>['actions']['speak']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.calls>['actions']['speak']['post']>[0]
      options?: Parameters<ReturnType<typeof client.calls>['actions']['speak']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostCallsCallControlIdActionsSpeakMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.calls(toValue(params)).actions.speak.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostCallsCallControlIdActionsSpeak<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.calls>['actions']['speak']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.calls>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.calls>['actions']['speak']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.calls>['actions']['speak']['post']>[0]
            options?: Parameters<ReturnType<typeof client.calls>['actions']['speak']['post']>[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostCallsCallControlIdActionsSpeakMutationOptions<
    TError,
    TOnMutateResult
  >(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostCallsCallControlIdActionsTranscriptionStartMutationKey() {
  return ['calls', '/calls/{call_control_id}/actions/transcription_start', 'POST'] as const
}

export function getPostCallsCallControlIdActionsTranscriptionStartMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.calls>['actions']['transcription_start']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.calls>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<typeof client.calls>['actions']['transcription_start']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.calls>['actions']['transcription_start']['post']>[0]
      options?: Parameters<
        ReturnType<typeof client.calls>['actions']['transcription_start']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostCallsCallControlIdActionsTranscriptionStartMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .calls(toValue(params))
        .actions.transcription_start.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostCallsCallControlIdActionsTranscriptionStart<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.calls>['actions']['transcription_start']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.calls>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.calls>['actions']['transcription_start']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<typeof client.calls>['actions']['transcription_start']['post']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.calls>['actions']['transcription_start']['post']
            >[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostCallsCallControlIdActionsTranscriptionStartMutationOptions<
    TError,
    TOnMutateResult
  >(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostCallsCallControlIdActionsTranscriptionStopMutationKey() {
  return ['calls', '/calls/{call_control_id}/actions/transcription_stop', 'POST'] as const
}

export function getPostCallsCallControlIdActionsTranscriptionStopMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.calls>['actions']['transcription_stop']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.calls>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.calls>['actions']['transcription_stop']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.calls>['actions']['transcription_stop']['post']>[0]
      options?: Parameters<
        ReturnType<typeof client.calls>['actions']['transcription_stop']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostCallsCallControlIdActionsTranscriptionStopMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .calls(toValue(params))
        .actions.transcription_stop.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostCallsCallControlIdActionsTranscriptionStop<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.calls>['actions']['transcription_stop']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.calls>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.calls>['actions']['transcription_stop']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<typeof client.calls>['actions']['transcription_stop']['post']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.calls>['actions']['transcription_stop']['post']
            >[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostCallsCallControlIdActionsTranscriptionStopMutationOptions<
    TError,
    TOnMutateResult
  >(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostCallsCallControlIdActionsTransferMutationKey() {
  return ['calls', '/calls/{call_control_id}/actions/transfer', 'POST'] as const
}

export function getPostCallsCallControlIdActionsTransferMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.calls>['actions']['transfer']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.calls>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.calls>['actions']['transfer']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.calls>['actions']['transfer']['post']>[0]
      options?: Parameters<ReturnType<typeof client.calls>['actions']['transfer']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostCallsCallControlIdActionsTransferMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .calls(toValue(params))
        .actions.transfer.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostCallsCallControlIdActionsTransfer<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.calls>['actions']['transfer']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.calls>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.calls>['actions']['transfer']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.calls>['actions']['transfer']['post']>[0]
            options?: Parameters<ReturnType<typeof client.calls>['actions']['transfer']['post']>[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostCallsCallControlIdActionsTransferMutationOptions<
    TError,
    TOnMutateResult
  >(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getCommentsQueryKey(options: Parameters<typeof client.comments.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['comments', '/comments', keyArgs] as const
}

export function getCommentsQueryOptions(options: Parameters<typeof client.comments.get>[0]) {
  return {
    queryKey: getCommentsQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.comments.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useComments<
  TData = Extract<Awaited<ReturnType<typeof client.comments.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.comments.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.comments.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.comments.get>>, { error: null }>['data'],
          ReturnType<typeof getCommentsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.comments.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getCommentsQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.comments.get({
          ...clientOptions,
          fetch: { ...clientOptions.fetch, signal },
        })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPostCommentsMutationKey() {
  return ['comments', '/comments', 'POST'] as const
}

export function getPostCommentsMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.comments.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.comments.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.comments.post>[0]
      options?: Parameters<typeof client.comments.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostCommentsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.comments.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostComments<
  TError = Exclude<Awaited<ReturnType<typeof client.comments.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.comments.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.comments.post>[0]
            options?: Parameters<typeof client.comments.post>[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostCommentsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getCommentsIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.comments>[0]>,
) {
  return ['comments', '/comments/{id}', toValue(params)] as const
}

export function getCommentsIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.comments>[0]>,
  options?: Parameters<ReturnType<typeof client.comments>['get']>[0],
) {
  return {
    queryKey: computed(() => getCommentsIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .comments(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useCommentsId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.comments>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.comments>['get']>>['error'], null>,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.comments>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.comments>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.comments>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getCommentsIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.comments>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getCommentsIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .comments(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPatchCommentsIdReadMutationKey() {
  return ['comments', '/comments/{id}/read', 'PATCH'] as const
}

export function getPatchCommentsIdReadMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.comments>['read']['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.comments>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.comments>['read']['patch']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.comments>['read']['patch']>[0]
      options?: Parameters<ReturnType<typeof client.comments>['read']['patch']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchCommentsIdReadMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.comments(toValue(params)).read.patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchCommentsIdRead<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.comments>['read']['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.comments>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.comments>['read']['patch']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.comments>['read']['patch']>[0]
            options?: Parameters<ReturnType<typeof client.comments>['read']['patch']>[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPatchCommentsIdReadMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getConferencesQueryKey(options?: Parameters<typeof client.conferences.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['conferences', '/conferences', keyArgs] as const
}

export function getConferencesQueryOptions(options?: Parameters<typeof client.conferences.get>[0]) {
  return {
    queryKey: getConferencesQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.conferences.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useConferences<
  TData = Extract<Awaited<ReturnType<typeof client.conferences.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.conferences.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.conferences.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.conferences.get>>, { error: null }>['data'],
          ReturnType<typeof getConferencesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.conferences.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getConferencesQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.conferences.get({
          ...clientOptions,
          fetch: { ...clientOptions?.fetch, signal },
        })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPostConferencesMutationKey() {
  return ['conferences', '/conferences', 'POST'] as const
}

export function getPostConferencesMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.conferences.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.conferences.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.conferences.post>[0]
      options?: Parameters<typeof client.conferences.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostConferencesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.conferences.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostConferences<
  TError = Exclude<Awaited<ReturnType<typeof client.conferences.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.conferences.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.conferences.post>[0]
            options?: Parameters<typeof client.conferences.post>[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostConferencesMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getConferencesConferenceIdParticipantsQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.conferences>[0]>,
  options?: Parameters<ReturnType<typeof client.conferences>['participants']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'conferences',
    '/conferences/{conference_id}/participants',
    toValue(params),
    keyArgs,
  ] as const
}

export function getConferencesConferenceIdParticipantsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.conferences>[0]>,
  options?: Parameters<ReturnType<typeof client.conferences>['participants']['get']>[0],
) {
  return {
    queryKey: computed(() => getConferencesConferenceIdParticipantsQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .conferences(toValue(params))
        .participants.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useConferencesConferenceIdParticipants<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.conferences>['participants']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.conferences>['participants']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.conferences>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.conferences>['participants']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.conferences>['participants']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getConferencesConferenceIdParticipantsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.conferences>['participants']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getConferencesConferenceIdParticipantsQueryKey(params, clientOptions),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .conferences(toValue(params))
          .participants.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getConferencesIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.conferences>[0]>,
) {
  return ['conferences', '/conferences/{id}', toValue(params)] as const
}

export function getConferencesIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.conferences>[0]>,
  options?: Parameters<ReturnType<typeof client.conferences>['get']>[0],
) {
  return {
    queryKey: computed(() => getConferencesIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .conferences(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useConferencesId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.conferences>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.conferences>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.conferences>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.conferences>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.conferences>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getConferencesIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.conferences>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getConferencesIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .conferences(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPostConferencesIdActionsDialParticipantMutationKey() {
  return ['conferences', '/conferences/{id}/actions/dial_participant', 'POST'] as const
}

export function getPostConferencesIdActionsDialParticipantMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.conferences>['actions']['dial_participant']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.conferences>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<typeof client.conferences>['actions']['dial_participant']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<typeof client.conferences>['actions']['dial_participant']['post']
      >[0]
      options?: Parameters<
        ReturnType<typeof client.conferences>['actions']['dial_participant']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostConferencesIdActionsDialParticipantMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .conferences(toValue(params))
        .actions.dial_participant.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostConferencesIdActionsDialParticipant<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.conferences>['actions']['dial_participant']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.conferences>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<typeof client.conferences>['actions']['dial_participant']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<typeof client.conferences>['actions']['dial_participant']['post']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.conferences>['actions']['dial_participant']['post']
            >[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostConferencesIdActionsDialParticipantMutationOptions<
    TError,
    TOnMutateResult
  >(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostConferencesIdActionsHoldMutationKey() {
  return ['conferences', '/conferences/{id}/actions/hold', 'POST'] as const
}

export function getPostConferencesIdActionsHoldMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.conferences>['actions']['hold']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.conferences>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.conferences>['actions']['hold']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.conferences>['actions']['hold']['post']>[0]
      options?: Parameters<ReturnType<typeof client.conferences>['actions']['hold']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostConferencesIdActionsHoldMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .conferences(toValue(params))
        .actions.hold.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostConferencesIdActionsHold<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.conferences>['actions']['hold']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.conferences>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.conferences>['actions']['hold']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.conferences>['actions']['hold']['post']>[0]
            options?: Parameters<
              ReturnType<typeof client.conferences>['actions']['hold']['post']
            >[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostConferencesIdActionsHoldMutationOptions<TError, TOnMutateResult>(
    params,
  )
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostConferencesIdActionsJoinMutationKey() {
  return ['conferences', '/conferences/{id}/actions/join', 'POST'] as const
}

export function getPostConferencesIdActionsJoinMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.conferences>['actions']['join']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.conferences>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.conferences>['actions']['join']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.conferences>['actions']['join']['post']>[0]
      options?: Parameters<ReturnType<typeof client.conferences>['actions']['join']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostConferencesIdActionsJoinMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .conferences(toValue(params))
        .actions.join.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostConferencesIdActionsJoin<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.conferences>['actions']['join']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.conferences>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.conferences>['actions']['join']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.conferences>['actions']['join']['post']>[0]
            options?: Parameters<
              ReturnType<typeof client.conferences>['actions']['join']['post']
            >[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostConferencesIdActionsJoinMutationOptions<TError, TOnMutateResult>(
    params,
  )
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostConferencesIdActionsLeaveMutationKey() {
  return ['conferences', '/conferences/{id}/actions/leave', 'POST'] as const
}

export function getPostConferencesIdActionsLeaveMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.conferences>['actions']['leave']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.conferences>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.conferences>['actions']['leave']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.conferences>['actions']['leave']['post']>[0]
      options?: Parameters<ReturnType<typeof client.conferences>['actions']['leave']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostConferencesIdActionsLeaveMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .conferences(toValue(params))
        .actions.leave.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostConferencesIdActionsLeave<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.conferences>['actions']['leave']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.conferences>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.conferences>['actions']['leave']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.conferences>['actions']['leave']['post']>[0]
            options?: Parameters<
              ReturnType<typeof client.conferences>['actions']['leave']['post']
            >[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostConferencesIdActionsLeaveMutationOptions<TError, TOnMutateResult>(
    params,
  )
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostConferencesIdActionsMuteMutationKey() {
  return ['conferences', '/conferences/{id}/actions/mute', 'POST'] as const
}

export function getPostConferencesIdActionsMuteMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.conferences>['actions']['mute']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.conferences>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.conferences>['actions']['mute']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.conferences>['actions']['mute']['post']>[0]
      options?: Parameters<ReturnType<typeof client.conferences>['actions']['mute']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostConferencesIdActionsMuteMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .conferences(toValue(params))
        .actions.mute.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostConferencesIdActionsMute<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.conferences>['actions']['mute']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.conferences>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.conferences>['actions']['mute']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.conferences>['actions']['mute']['post']>[0]
            options?: Parameters<
              ReturnType<typeof client.conferences>['actions']['mute']['post']
            >[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostConferencesIdActionsMuteMutationOptions<TError, TOnMutateResult>(
    params,
  )
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostConferencesIdActionsPlayMutationKey() {
  return ['conferences', '/conferences/{id}/actions/play', 'POST'] as const
}

export function getPostConferencesIdActionsPlayMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.conferences>['actions']['play']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.conferences>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.conferences>['actions']['play']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.conferences>['actions']['play']['post']>[0]
      options?: Parameters<ReturnType<typeof client.conferences>['actions']['play']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostConferencesIdActionsPlayMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .conferences(toValue(params))
        .actions.play.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostConferencesIdActionsPlay<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.conferences>['actions']['play']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.conferences>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.conferences>['actions']['play']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.conferences>['actions']['play']['post']>[0]
            options?: Parameters<
              ReturnType<typeof client.conferences>['actions']['play']['post']
            >[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostConferencesIdActionsPlayMutationOptions<TError, TOnMutateResult>(
    params,
  )
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostConferencesIdActionsRecordStartMutationKey() {
  return ['conferences', '/conferences/{id}/actions/record_start', 'POST'] as const
}

export function getPostConferencesIdActionsRecordStartMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.conferences>['actions']['record_start']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.conferences>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.conferences>['actions']['record_start']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.conferences>['actions']['record_start']['post']>[0]
      options?: Parameters<
        ReturnType<typeof client.conferences>['actions']['record_start']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostConferencesIdActionsRecordStartMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .conferences(toValue(params))
        .actions.record_start.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostConferencesIdActionsRecordStart<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.conferences>['actions']['record_start']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.conferences>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.conferences>['actions']['record_start']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<typeof client.conferences>['actions']['record_start']['post']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.conferences>['actions']['record_start']['post']
            >[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostConferencesIdActionsRecordStartMutationOptions<
    TError,
    TOnMutateResult
  >(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostConferencesIdActionsRecordStopMutationKey() {
  return ['conferences', '/conferences/{id}/actions/record_stop', 'POST'] as const
}

export function getPostConferencesIdActionsRecordStopMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.conferences>['actions']['record_stop']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.conferences>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.conferences>['actions']['record_stop']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.conferences>['actions']['record_stop']['post']>[0]
      options?: Parameters<
        ReturnType<typeof client.conferences>['actions']['record_stop']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostConferencesIdActionsRecordStopMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .conferences(toValue(params))
        .actions.record_stop.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostConferencesIdActionsRecordStop<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.conferences>['actions']['record_stop']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.conferences>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.conferences>['actions']['record_stop']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<typeof client.conferences>['actions']['record_stop']['post']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.conferences>['actions']['record_stop']['post']
            >[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostConferencesIdActionsRecordStopMutationOptions<
    TError,
    TOnMutateResult
  >(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostConferencesIdActionsSpeakMutationKey() {
  return ['conferences', '/conferences/{id}/actions/speak', 'POST'] as const
}

export function getPostConferencesIdActionsSpeakMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.conferences>['actions']['speak']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.conferences>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.conferences>['actions']['speak']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.conferences>['actions']['speak']['post']>[0]
      options?: Parameters<ReturnType<typeof client.conferences>['actions']['speak']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostConferencesIdActionsSpeakMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .conferences(toValue(params))
        .actions.speak.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostConferencesIdActionsSpeak<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.conferences>['actions']['speak']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.conferences>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.conferences>['actions']['speak']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.conferences>['actions']['speak']['post']>[0]
            options?: Parameters<
              ReturnType<typeof client.conferences>['actions']['speak']['post']
            >[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostConferencesIdActionsSpeakMutationOptions<TError, TOnMutateResult>(
    params,
  )
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostConferencesIdActionsStopMutationKey() {
  return ['conferences', '/conferences/{id}/actions/stop', 'POST'] as const
}

export function getPostConferencesIdActionsStopMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.conferences>['actions']['stop']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.conferences>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.conferences>['actions']['stop']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.conferences>['actions']['stop']['post']>[0]
      options?: Parameters<ReturnType<typeof client.conferences>['actions']['stop']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostConferencesIdActionsStopMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .conferences(toValue(params))
        .actions.stop.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostConferencesIdActionsStop<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.conferences>['actions']['stop']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.conferences>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.conferences>['actions']['stop']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.conferences>['actions']['stop']['post']>[0]
            options?: Parameters<
              ReturnType<typeof client.conferences>['actions']['stop']['post']
            >[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostConferencesIdActionsStopMutationOptions<TError, TOnMutateResult>(
    params,
  )
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostConferencesIdActionsUnholdMutationKey() {
  return ['conferences', '/conferences/{id}/actions/unhold', 'POST'] as const
}

export function getPostConferencesIdActionsUnholdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.conferences>['actions']['unhold']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.conferences>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.conferences>['actions']['unhold']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.conferences>['actions']['unhold']['post']>[0]
      options?: Parameters<ReturnType<typeof client.conferences>['actions']['unhold']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostConferencesIdActionsUnholdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .conferences(toValue(params))
        .actions.unhold.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostConferencesIdActionsUnhold<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.conferences>['actions']['unhold']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.conferences>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.conferences>['actions']['unhold']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.conferences>['actions']['unhold']['post']>[0]
            options?: Parameters<
              ReturnType<typeof client.conferences>['actions']['unhold']['post']
            >[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostConferencesIdActionsUnholdMutationOptions<
    TError,
    TOnMutateResult
  >(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostConferencesIdActionsUnmuteMutationKey() {
  return ['conferences', '/conferences/{id}/actions/unmute', 'POST'] as const
}

export function getPostConferencesIdActionsUnmuteMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.conferences>['actions']['unmute']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.conferences>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.conferences>['actions']['unmute']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.conferences>['actions']['unmute']['post']>[0]
      options?: Parameters<ReturnType<typeof client.conferences>['actions']['unmute']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostConferencesIdActionsUnmuteMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .conferences(toValue(params))
        .actions.unmute.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostConferencesIdActionsUnmute<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.conferences>['actions']['unmute']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.conferences>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.conferences>['actions']['unmute']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.conferences>['actions']['unmute']['post']>[0]
            options?: Parameters<
              ReturnType<typeof client.conferences>['actions']['unmute']['post']
            >[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostConferencesIdActionsUnmuteMutationOptions<
    TError,
    TOnMutateResult
  >(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostConferencesIdActionsUpdateMutationKey() {
  return ['conferences', '/conferences/{id}/actions/update', 'POST'] as const
}

export function getPostConferencesIdActionsUpdateMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.conferences>['actions']['update']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.conferences>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.conferences>['actions']['update']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.conferences>['actions']['update']['post']>[0]
      options?: Parameters<ReturnType<typeof client.conferences>['actions']['update']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostConferencesIdActionsUpdateMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .conferences(toValue(params))
        .actions.update.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostConferencesIdActionsUpdate<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.conferences>['actions']['update']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.conferences>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.conferences>['actions']['update']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.conferences>['actions']['update']['post']>[0]
            options?: Parameters<
              ReturnType<typeof client.conferences>['actions']['update']['post']
            >[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostConferencesIdActionsUpdateMutationOptions<
    TError,
    TOnMutateResult
  >(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getConnectionsQueryKey(options?: Parameters<typeof client.connections.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['connections', '/connections', keyArgs] as const
}

export function getConnectionsQueryOptions(options?: Parameters<typeof client.connections.get>[0]) {
  return {
    queryKey: getConnectionsQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.connections.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useConnections<
  TData = Extract<Awaited<ReturnType<typeof client.connections.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.connections.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.connections.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.connections.get>>, { error: null }>['data'],
          ReturnType<typeof getConnectionsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.connections.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getConnectionsQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.connections.get({
          ...clientOptions,
          fetch: { ...clientOptions?.fetch, signal },
        })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getConnectionsIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.connections>[0]>,
) {
  return ['connections', '/connections/{id}', toValue(params)] as const
}

export function getConnectionsIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.connections>[0]>,
  options?: Parameters<ReturnType<typeof client.connections>['get']>[0],
) {
  return {
    queryKey: computed(() => getConnectionsIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .connections(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useConnectionsId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.connections>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.connections>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.connections>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.connections>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.connections>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getConnectionsIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.connections>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getConnectionsIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .connections(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getCredentialConnectionsQueryKey(
  options?: Parameters<typeof client.credential_connections.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['credential_connections', '/credential_connections', keyArgs] as const
}

export function getCredentialConnectionsQueryOptions(
  options?: Parameters<typeof client.credential_connections.get>[0],
) {
  return {
    queryKey: getCredentialConnectionsQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.credential_connections.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useCredentialConnections<
  TData = Extract<
    Awaited<ReturnType<typeof client.credential_connections.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.credential_connections.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.credential_connections.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.credential_connections.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getCredentialConnectionsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.credential_connections.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getCredentialConnectionsQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.credential_connections.get({
          ...clientOptions,
          fetch: { ...clientOptions?.fetch, signal },
        })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPostCredentialConnectionsMutationKey() {
  return ['credential_connections', '/credential_connections', 'POST'] as const
}

export function getPostCredentialConnectionsMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.credential_connections.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.credential_connections.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.credential_connections.post>[0]
      options?: Parameters<typeof client.credential_connections.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostCredentialConnectionsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.credential_connections.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostCredentialConnections<
  TError = Exclude<Awaited<ReturnType<typeof client.credential_connections.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.credential_connections.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.credential_connections.post>[0]
            options?: Parameters<typeof client.credential_connections.post>[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostCredentialConnectionsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getCredentialConnectionsIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.credential_connections>[0]>,
) {
  return ['credential_connections', '/credential_connections/{id}', toValue(params)] as const
}

export function getCredentialConnectionsIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.credential_connections>[0]>,
  options?: Parameters<ReturnType<typeof client.credential_connections>['get']>[0],
) {
  return {
    queryKey: computed(() => getCredentialConnectionsIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .credential_connections(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useCredentialConnectionsId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.credential_connections>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.credential_connections>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.credential_connections>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.credential_connections>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.credential_connections>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getCredentialConnectionsIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.credential_connections>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getCredentialConnectionsIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .credential_connections(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getDeleteCredentialConnectionsIdMutationKey() {
  return ['credential_connections', '/credential_connections/{id}', 'DELETE'] as const
}

export function getDeleteCredentialConnectionsIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.credential_connections>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.credential_connections>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.credential_connections>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.credential_connections>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.credential_connections>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteCredentialConnectionsIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .credential_connections(toValue(params))
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteCredentialConnectionsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.credential_connections>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.credential_connections>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.credential_connections>['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.credential_connections>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.credential_connections>['delete']>[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteCredentialConnectionsIdMutationOptions<TError, TOnMutateResult>(
    params,
  )
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPatchCredentialConnectionsIdMutationKey() {
  return ['credential_connections', '/credential_connections/{id}', 'PATCH'] as const
}

export function getPatchCredentialConnectionsIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.credential_connections>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.credential_connections>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.credential_connections>['patch']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.credential_connections>['patch']>[0]
      options?: Parameters<ReturnType<typeof client.credential_connections>['patch']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchCredentialConnectionsIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .credential_connections(toValue(params))
        .patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchCredentialConnectionsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.credential_connections>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.credential_connections>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.credential_connections>['patch']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.credential_connections>['patch']>[0]
            options?: Parameters<ReturnType<typeof client.credential_connections>['patch']>[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPatchCredentialConnectionsIdMutationOptions<TError, TOnMutateResult>(
    params,
  )
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDetailRecordsQueryKey(options: Parameters<typeof client.detail_records.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['detail_records', '/detail_records', keyArgs] as const
}

export function getDetailRecordsQueryOptions(
  options: Parameters<typeof client.detail_records.get>[0],
) {
  return {
    queryKey: getDetailRecordsQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.detail_records.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useDetailRecords<
  TData = Extract<Awaited<ReturnType<typeof client.detail_records.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.detail_records.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.detail_records.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.detail_records.get>>, { error: null }>['data'],
          ReturnType<typeof getDetailRecordsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.detail_records.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getDetailRecordsQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.detail_records.get({
          ...clientOptions,
          fetch: { ...clientOptions.fetch, signal },
        })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getDocumentLinksQueryKey(
  options?: Parameters<typeof client.document_links.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['document_links', '/document_links', keyArgs] as const
}

export function getDocumentLinksQueryOptions(
  options?: Parameters<typeof client.document_links.get>[0],
) {
  return {
    queryKey: getDocumentLinksQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.document_links.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useDocumentLinks<
  TData = Extract<Awaited<ReturnType<typeof client.document_links.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.document_links.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.document_links.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.document_links.get>>, { error: null }>['data'],
          ReturnType<typeof getDocumentLinksQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.document_links.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getDocumentLinksQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.document_links.get({
          ...clientOptions,
          fetch: { ...clientOptions?.fetch, signal },
        })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getDocumentsQueryKey(options?: Parameters<typeof client.documents.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['documents', '/documents', keyArgs] as const
}

export function getDocumentsQueryOptions(options?: Parameters<typeof client.documents.get>[0]) {
  return {
    queryKey: getDocumentsQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.documents.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useDocuments<
  TData = Extract<Awaited<ReturnType<typeof client.documents.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.documents.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.documents.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.documents.get>>, { error: null }>['data'],
          ReturnType<typeof getDocumentsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.documents.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getDocumentsQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.documents.get({
          ...clientOptions,
          fetch: { ...clientOptions?.fetch, signal },
        })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPostDocumentsMutationKey() {
  return ['documents', '/documents', 'POST'] as const
}

export function getPostDocumentsMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.documents.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.documents.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.documents.post>[0]
      options?: Parameters<typeof client.documents.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostDocumentsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.documents.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostDocuments<
  TError = Exclude<Awaited<ReturnType<typeof client.documents.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.documents.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.documents.post>[0]
            options?: Parameters<typeof client.documents.post>[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostDocumentsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDocumentsIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.documents>[0]>,
) {
  return ['documents', '/documents/{id}', toValue(params)] as const
}

export function getDocumentsIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.documents>[0]>,
  options?: Parameters<ReturnType<typeof client.documents>['get']>[0],
) {
  return {
    queryKey: computed(() => getDocumentsIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .documents(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useDocumentsId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.documents>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.documents>['get']>>['error'], null>,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.documents>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.documents>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.documents>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getDocumentsIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.documents>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getDocumentsIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .documents(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getDeleteDocumentsIdMutationKey() {
  return ['documents', '/documents/{id}', 'DELETE'] as const
}

export function getDeleteDocumentsIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.documents>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.documents>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.documents>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.documents>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.documents>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteDocumentsIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.documents(toValue(params)).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteDocumentsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.documents>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.documents>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.documents>['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.documents>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.documents>['delete']>[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteDocumentsIdMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPatchDocumentsIdMutationKey() {
  return ['documents', '/documents/{id}', 'PATCH'] as const
}

export function getPatchDocumentsIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.documents>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.documents>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.documents>['patch']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.documents>['patch']>[0]
      options?: Parameters<ReturnType<typeof client.documents>['patch']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchDocumentsIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.documents(toValue(params)).patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchDocumentsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.documents>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.documents>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.documents>['patch']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.documents>['patch']>[0]
            options?: Parameters<ReturnType<typeof client.documents>['patch']>[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPatchDocumentsIdMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDocumentsIdDownloadQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.documents>[0]>,
) {
  return ['documents', '/documents/{id}/download', toValue(params)] as const
}

export function getDocumentsIdDownloadQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.documents>[0]>,
  options?: Parameters<ReturnType<typeof client.documents>['download']['get']>[0],
) {
  return {
    queryKey: computed(() => getDocumentsIdDownloadQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .documents(toValue(params))
        .download.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useDocumentsIdDownload<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.documents>['download']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.documents>['download']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.documents>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.documents>['download']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.documents>['download']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getDocumentsIdDownloadQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.documents>['download']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getDocumentsIdDownloadQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .documents(toValue(params))
          .download.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getFaxApplicationsQueryKey(
  options?: Parameters<typeof client.fax_applications.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['fax_applications', '/fax_applications', keyArgs] as const
}

export function getFaxApplicationsQueryOptions(
  options?: Parameters<typeof client.fax_applications.get>[0],
) {
  return {
    queryKey: getFaxApplicationsQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.fax_applications.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useFaxApplications<
  TData = Extract<Awaited<ReturnType<typeof client.fax_applications.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.fax_applications.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.fax_applications.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.fax_applications.get>>, { error: null }>['data'],
          ReturnType<typeof getFaxApplicationsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.fax_applications.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getFaxApplicationsQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.fax_applications.get({
          ...clientOptions,
          fetch: { ...clientOptions?.fetch, signal },
        })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPostFaxApplicationsMutationKey() {
  return ['fax_applications', '/fax_applications', 'POST'] as const
}

export function getPostFaxApplicationsMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.fax_applications.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.fax_applications.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.fax_applications.post>[0]
      options?: Parameters<typeof client.fax_applications.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostFaxApplicationsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.fax_applications.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostFaxApplications<
  TError = Exclude<Awaited<ReturnType<typeof client.fax_applications.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.fax_applications.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.fax_applications.post>[0]
            options?: Parameters<typeof client.fax_applications.post>[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostFaxApplicationsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getFaxApplicationsIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.fax_applications>[0]>,
) {
  return ['fax_applications', '/fax_applications/{id}', toValue(params)] as const
}

export function getFaxApplicationsIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.fax_applications>[0]>,
  options?: Parameters<ReturnType<typeof client.fax_applications>['get']>[0],
) {
  return {
    queryKey: computed(() => getFaxApplicationsIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .fax_applications(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useFaxApplicationsId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.fax_applications>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.fax_applications>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.fax_applications>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.fax_applications>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.fax_applications>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getFaxApplicationsIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.fax_applications>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getFaxApplicationsIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .fax_applications(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getDeleteFaxApplicationsIdMutationKey() {
  return ['fax_applications', '/fax_applications/{id}', 'DELETE'] as const
}

export function getDeleteFaxApplicationsIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.fax_applications>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.fax_applications>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.fax_applications>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.fax_applications>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.fax_applications>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteFaxApplicationsIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.fax_applications(toValue(params)).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteFaxApplicationsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.fax_applications>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.fax_applications>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.fax_applications>['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.fax_applications>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.fax_applications>['delete']>[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteFaxApplicationsIdMutationOptions<TError, TOnMutateResult>(
    params,
  )
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPatchFaxApplicationsIdMutationKey() {
  return ['fax_applications', '/fax_applications/{id}', 'PATCH'] as const
}

export function getPatchFaxApplicationsIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.fax_applications>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.fax_applications>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.fax_applications>['patch']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.fax_applications>['patch']>[0]
      options?: Parameters<ReturnType<typeof client.fax_applications>['patch']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchFaxApplicationsIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.fax_applications(toValue(params)).patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchFaxApplicationsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.fax_applications>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.fax_applications>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.fax_applications>['patch']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.fax_applications>['patch']>[0]
            options?: Parameters<ReturnType<typeof client.fax_applications>['patch']>[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPatchFaxApplicationsIdMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getFaxesQueryKey(options?: Parameters<typeof client.faxes.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['faxes', '/faxes', keyArgs] as const
}

export function getFaxesQueryOptions(options?: Parameters<typeof client.faxes.get>[0]) {
  return {
    queryKey: getFaxesQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.faxes.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useFaxes<
  TData = Extract<Awaited<ReturnType<typeof client.faxes.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.faxes.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.faxes.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.faxes.get>>, { error: null }>['data'],
          ReturnType<typeof getFaxesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.faxes.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getFaxesQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.faxes.get({
          ...clientOptions,
          fetch: { ...clientOptions?.fetch, signal },
        })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPostFaxesMutationKey() {
  return ['faxes', '/faxes', 'POST'] as const
}

export function getPostFaxesMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.faxes.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.faxes.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.faxes.post>[0]
      options?: Parameters<typeof client.faxes.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostFaxesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.faxes.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostFaxes<
  TError = Exclude<Awaited<ReturnType<typeof client.faxes.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.faxes.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.faxes.post>[0]
            options?: Parameters<typeof client.faxes.post>[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostFaxesMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getFaxesIdQueryKey(params: MaybeRefOrGetter<Parameters<typeof client.faxes>[0]>) {
  return ['faxes', '/faxes/{id}', toValue(params)] as const
}

export function getFaxesIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.faxes>[0]>,
  options?: Parameters<ReturnType<typeof client.faxes>['get']>[0],
) {
  return {
    queryKey: computed(() => getFaxesIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .faxes(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useFaxesId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.faxes>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.faxes>['get']>>['error'], null>,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.faxes>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.faxes>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.faxes>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getFaxesIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.faxes>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getFaxesIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .faxes(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getDeleteFaxesIdMutationKey() {
  return ['faxes', '/faxes/{id}', 'DELETE'] as const
}

export function getDeleteFaxesIdMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.faxes>['delete']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.faxes>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.faxes>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.faxes>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.faxes>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteFaxesIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.faxes(toValue(params)).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteFaxesId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.faxes>['delete']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.faxes>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.faxes>['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.faxes>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.faxes>['delete']>[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteFaxesIdMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostFaxesIdActionsRefreshMutationKey() {
  return ['faxes', '/faxes/{id}/actions/refresh', 'POST'] as const
}

export function getPostFaxesIdActionsRefreshMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.faxes>['actions']['refresh']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.faxes>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.faxes>['actions']['refresh']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.faxes>['actions']['refresh']['post']>[0]
      options?: Parameters<ReturnType<typeof client.faxes>['actions']['refresh']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostFaxesIdActionsRefreshMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .faxes(toValue(params))
        .actions.refresh.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostFaxesIdActionsRefresh<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.faxes>['actions']['refresh']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.faxes>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.faxes>['actions']['refresh']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.faxes>['actions']['refresh']['post']>[0]
            options?: Parameters<ReturnType<typeof client.faxes>['actions']['refresh']['post']>[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostFaxesIdActionsRefreshMutationOptions<TError, TOnMutateResult>(
    params,
  )
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getFqdnConnectionsQueryKey(
  options?: Parameters<typeof client.fqdn_connections.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['fqdn_connections', '/fqdn_connections', keyArgs] as const
}

export function getFqdnConnectionsQueryOptions(
  options?: Parameters<typeof client.fqdn_connections.get>[0],
) {
  return {
    queryKey: getFqdnConnectionsQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.fqdn_connections.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useFqdnConnections<
  TData = Extract<Awaited<ReturnType<typeof client.fqdn_connections.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.fqdn_connections.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.fqdn_connections.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.fqdn_connections.get>>, { error: null }>['data'],
          ReturnType<typeof getFqdnConnectionsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.fqdn_connections.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getFqdnConnectionsQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.fqdn_connections.get({
          ...clientOptions,
          fetch: { ...clientOptions?.fetch, signal },
        })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPostFqdnConnectionsMutationKey() {
  return ['fqdn_connections', '/fqdn_connections', 'POST'] as const
}

export function getPostFqdnConnectionsMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.fqdn_connections.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.fqdn_connections.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.fqdn_connections.post>[0]
      options?: Parameters<typeof client.fqdn_connections.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostFqdnConnectionsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.fqdn_connections.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostFqdnConnections<
  TError = Exclude<Awaited<ReturnType<typeof client.fqdn_connections.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.fqdn_connections.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.fqdn_connections.post>[0]
            options?: Parameters<typeof client.fqdn_connections.post>[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostFqdnConnectionsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getFqdnConnectionsIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.fqdn_connections>[0]>,
) {
  return ['fqdn_connections', '/fqdn_connections/{id}', toValue(params)] as const
}

export function getFqdnConnectionsIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.fqdn_connections>[0]>,
  options?: Parameters<ReturnType<typeof client.fqdn_connections>['get']>[0],
) {
  return {
    queryKey: computed(() => getFqdnConnectionsIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .fqdn_connections(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useFqdnConnectionsId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.fqdn_connections>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.fqdn_connections>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.fqdn_connections>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.fqdn_connections>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.fqdn_connections>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getFqdnConnectionsIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.fqdn_connections>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getFqdnConnectionsIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .fqdn_connections(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getDeleteFqdnConnectionsIdMutationKey() {
  return ['fqdn_connections', '/fqdn_connections/{id}', 'DELETE'] as const
}

export function getDeleteFqdnConnectionsIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.fqdn_connections>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.fqdn_connections>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.fqdn_connections>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.fqdn_connections>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.fqdn_connections>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteFqdnConnectionsIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.fqdn_connections(toValue(params)).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteFqdnConnectionsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.fqdn_connections>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.fqdn_connections>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.fqdn_connections>['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.fqdn_connections>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.fqdn_connections>['delete']>[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteFqdnConnectionsIdMutationOptions<TError, TOnMutateResult>(
    params,
  )
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPatchFqdnConnectionsIdMutationKey() {
  return ['fqdn_connections', '/fqdn_connections/{id}', 'PATCH'] as const
}

export function getPatchFqdnConnectionsIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.fqdn_connections>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.fqdn_connections>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.fqdn_connections>['patch']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.fqdn_connections>['patch']>[0]
      options?: Parameters<ReturnType<typeof client.fqdn_connections>['patch']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchFqdnConnectionsIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.fqdn_connections(toValue(params)).patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchFqdnConnectionsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.fqdn_connections>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.fqdn_connections>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.fqdn_connections>['patch']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.fqdn_connections>['patch']>[0]
            options?: Parameters<ReturnType<typeof client.fqdn_connections>['patch']>[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPatchFqdnConnectionsIdMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getFqdnsQueryKey(options?: Parameters<typeof client.fqdns.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['fqdns', '/fqdns', keyArgs] as const
}

export function getFqdnsQueryOptions(options?: Parameters<typeof client.fqdns.get>[0]) {
  return {
    queryKey: getFqdnsQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.fqdns.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useFqdns<
  TData = Extract<Awaited<ReturnType<typeof client.fqdns.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.fqdns.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.fqdns.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.fqdns.get>>, { error: null }>['data'],
          ReturnType<typeof getFqdnsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.fqdns.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getFqdnsQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.fqdns.get({
          ...clientOptions,
          fetch: { ...clientOptions?.fetch, signal },
        })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPostFqdnsMutationKey() {
  return ['fqdns', '/fqdns', 'POST'] as const
}

export function getPostFqdnsMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.fqdns.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.fqdns.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.fqdns.post>[0]
      options?: Parameters<typeof client.fqdns.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostFqdnsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.fqdns.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostFqdns<
  TError = Exclude<Awaited<ReturnType<typeof client.fqdns.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.fqdns.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.fqdns.post>[0]
            options?: Parameters<typeof client.fqdns.post>[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostFqdnsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getFqdnsIdQueryKey(params: MaybeRefOrGetter<Parameters<typeof client.fqdns>[0]>) {
  return ['fqdns', '/fqdns/{id}', toValue(params)] as const
}

export function getFqdnsIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.fqdns>[0]>,
  options?: Parameters<ReturnType<typeof client.fqdns>['get']>[0],
) {
  return {
    queryKey: computed(() => getFqdnsIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .fqdns(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useFqdnsId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.fqdns>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.fqdns>['get']>>['error'], null>,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.fqdns>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.fqdns>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.fqdns>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getFqdnsIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.fqdns>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getFqdnsIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .fqdns(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getDeleteFqdnsIdMutationKey() {
  return ['fqdns', '/fqdns/{id}', 'DELETE'] as const
}

export function getDeleteFqdnsIdMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.fqdns>['delete']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.fqdns>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.fqdns>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.fqdns>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.fqdns>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteFqdnsIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.fqdns(toValue(params)).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteFqdnsId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.fqdns>['delete']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.fqdns>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.fqdns>['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.fqdns>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.fqdns>['delete']>[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteFqdnsIdMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPatchFqdnsIdMutationKey() {
  return ['fqdns', '/fqdns/{id}', 'PATCH'] as const
}

export function getPatchFqdnsIdMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.fqdns>['patch']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.fqdns>[0]>) {
  return mutationOptions<
    Extract<Awaited<ReturnType<ReturnType<typeof client.fqdns>['patch']>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.fqdns>['patch']>[0]
      options?: Parameters<ReturnType<typeof client.fqdns>['patch']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchFqdnsIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.fqdns(toValue(params)).patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchFqdnsId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.fqdns>['patch']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.fqdns>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.fqdns>['patch']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.fqdns>['patch']>[0]
            options?: Parameters<ReturnType<typeof client.fqdns>['patch']>[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPatchFqdnsIdMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getInventoryCoverageQueryKey(
  options: Parameters<typeof client.inventory_coverage.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['inventory_coverage', '/inventory_coverage', keyArgs] as const
}

export function getInventoryCoverageQueryOptions(
  options: Parameters<typeof client.inventory_coverage.get>[0],
) {
  return {
    queryKey: getInventoryCoverageQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.inventory_coverage.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useInventoryCoverage<
  TData = Extract<
    Awaited<ReturnType<typeof client.inventory_coverage.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.inventory_coverage.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.inventory_coverage.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.inventory_coverage.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getInventoryCoverageQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.inventory_coverage.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getInventoryCoverageQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.inventory_coverage.get({
          ...clientOptions,
          fetch: { ...clientOptions.fetch, signal },
        })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getIpConnectionsQueryKey(
  options?: Parameters<typeof client.ip_connections.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['ip_connections', '/ip_connections', keyArgs] as const
}

export function getIpConnectionsQueryOptions(
  options?: Parameters<typeof client.ip_connections.get>[0],
) {
  return {
    queryKey: getIpConnectionsQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.ip_connections.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useIpConnections<
  TData = Extract<Awaited<ReturnType<typeof client.ip_connections.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.ip_connections.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.ip_connections.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.ip_connections.get>>, { error: null }>['data'],
          ReturnType<typeof getIpConnectionsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.ip_connections.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getIpConnectionsQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.ip_connections.get({
          ...clientOptions,
          fetch: { ...clientOptions?.fetch, signal },
        })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPostIpConnectionsMutationKey() {
  return ['ip_connections', '/ip_connections', 'POST'] as const
}

export function getPostIpConnectionsMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.ip_connections.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.ip_connections.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.ip_connections.post>[0]
      options?: Parameters<typeof client.ip_connections.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostIpConnectionsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.ip_connections.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostIpConnections<
  TError = Exclude<Awaited<ReturnType<typeof client.ip_connections.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.ip_connections.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.ip_connections.post>[0]
            options?: Parameters<typeof client.ip_connections.post>[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostIpConnectionsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getIpConnectionsIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.ip_connections>[0]>,
) {
  return ['ip_connections', '/ip_connections/{id}', toValue(params)] as const
}

export function getIpConnectionsIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.ip_connections>[0]>,
  options?: Parameters<ReturnType<typeof client.ip_connections>['get']>[0],
) {
  return {
    queryKey: computed(() => getIpConnectionsIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .ip_connections(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useIpConnectionsId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.ip_connections>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.ip_connections>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.ip_connections>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.ip_connections>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.ip_connections>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getIpConnectionsIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.ip_connections>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getIpConnectionsIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .ip_connections(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getDeleteIpConnectionsIdMutationKey() {
  return ['ip_connections', '/ip_connections/{id}', 'DELETE'] as const
}

export function getDeleteIpConnectionsIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.ip_connections>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.ip_connections>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.ip_connections>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.ip_connections>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.ip_connections>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteIpConnectionsIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.ip_connections(toValue(params)).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteIpConnectionsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.ip_connections>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.ip_connections>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.ip_connections>['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.ip_connections>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.ip_connections>['delete']>[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteIpConnectionsIdMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPatchIpConnectionsIdMutationKey() {
  return ['ip_connections', '/ip_connections/{id}', 'PATCH'] as const
}

export function getPatchIpConnectionsIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.ip_connections>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.ip_connections>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.ip_connections>['patch']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.ip_connections>['patch']>[0]
      options?: Parameters<ReturnType<typeof client.ip_connections>['patch']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchIpConnectionsIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.ip_connections(toValue(params)).patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchIpConnectionsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.ip_connections>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.ip_connections>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.ip_connections>['patch']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.ip_connections>['patch']>[0]
            options?: Parameters<ReturnType<typeof client.ip_connections>['patch']>[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPatchIpConnectionsIdMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getIpsQueryKey(options?: Parameters<typeof client.ips.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['ips', '/ips', keyArgs] as const
}

export function getIpsQueryOptions(options?: Parameters<typeof client.ips.get>[0]) {
  return {
    queryKey: getIpsQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.ips.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useIps<
  TData = Extract<Awaited<ReturnType<typeof client.ips.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.ips.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.ips.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.ips.get>>, { error: null }>['data'],
          ReturnType<typeof getIpsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.ips.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getIpsQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.ips.get({
          ...clientOptions,
          fetch: { ...clientOptions?.fetch, signal },
        })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPostIpsMutationKey() {
  return ['ips', '/ips', 'POST'] as const
}

export function getPostIpsMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.ips.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.ips.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.ips.post>[0]
      options?: Parameters<typeof client.ips.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostIpsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.ips.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostIps<
  TError = Exclude<Awaited<ReturnType<typeof client.ips.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.ips.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.ips.post>[0]
            options?: Parameters<typeof client.ips.post>[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostIpsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getIpsIdQueryKey(params: MaybeRefOrGetter<Parameters<typeof client.ips>[0]>) {
  return ['ips', '/ips/{id}', toValue(params)] as const
}

export function getIpsIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.ips>[0]>,
  options?: Parameters<ReturnType<typeof client.ips>['get']>[0],
) {
  return {
    queryKey: computed(() => getIpsIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .ips(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useIpsId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.ips>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.ips>['get']>>['error'], null>,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.ips>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.ips>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.ips>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getIpsIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.ips>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getIpsIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .ips(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getDeleteIpsIdMutationKey() {
  return ['ips', '/ips/{id}', 'DELETE'] as const
}

export function getDeleteIpsIdMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.ips>['delete']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.ips>[0]>) {
  return mutationOptions<
    Extract<Awaited<ReturnType<ReturnType<typeof client.ips>['delete']>>, { error: null }>['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.ips>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.ips>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteIpsIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.ips(toValue(params)).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteIpsId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.ips>['delete']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.ips>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.ips>['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.ips>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.ips>['delete']>[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteIpsIdMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPatchIpsIdMutationKey() {
  return ['ips', '/ips/{id}', 'PATCH'] as const
}

export function getPatchIpsIdMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.ips>['patch']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.ips>[0]>) {
  return mutationOptions<
    Extract<Awaited<ReturnType<ReturnType<typeof client.ips>['patch']>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.ips>['patch']>[0]
      options?: Parameters<ReturnType<typeof client.ips>['patch']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchIpsIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.ips(toValue(params)).patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchIpsId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.ips>['patch']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.ips>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.ips>['patch']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.ips>['patch']>[0]
            options?: Parameters<ReturnType<typeof client.ips>['patch']>[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPatchIpsIdMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostLedgerBillingGroupReportsMutationKey() {
  return ['ledger_billing_group_reports', '/ledger_billing_group_reports', 'POST'] as const
}

export function getPostLedgerBillingGroupReportsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.ledger_billing_group_reports.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.ledger_billing_group_reports.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.ledger_billing_group_reports.post>[0]
      options?: Parameters<typeof client.ledger_billing_group_reports.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostLedgerBillingGroupReportsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.ledger_billing_group_reports.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostLedgerBillingGroupReports<
  TError = Exclude<
    Awaited<ReturnType<typeof client.ledger_billing_group_reports.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.ledger_billing_group_reports.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.ledger_billing_group_reports.post>[0]
            options?: Parameters<typeof client.ledger_billing_group_reports.post>[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostLedgerBillingGroupReportsMutationOptions<
    TError,
    TOnMutateResult
  >()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getLedgerBillingGroupReportsIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.ledger_billing_group_reports>[0]>,
) {
  return [
    'ledger_billing_group_reports',
    '/ledger_billing_group_reports/{id}',
    toValue(params),
  ] as const
}

export function getLedgerBillingGroupReportsIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.ledger_billing_group_reports>[0]>,
  options?: Parameters<ReturnType<typeof client.ledger_billing_group_reports>['get']>[0],
) {
  return {
    queryKey: computed(() => getLedgerBillingGroupReportsIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .ledger_billing_group_reports(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useLedgerBillingGroupReportsId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.ledger_billing_group_reports>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.ledger_billing_group_reports>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.ledger_billing_group_reports>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.ledger_billing_group_reports>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.ledger_billing_group_reports>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getLedgerBillingGroupReportsIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.ledger_billing_group_reports>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getLedgerBillingGroupReportsIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .ledger_billing_group_reports(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getManagedAccountsQueryKey(
  options?: Parameters<typeof client.managed_accounts.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['managed_accounts', '/managed_accounts', keyArgs] as const
}

export function getManagedAccountsQueryOptions(
  options?: Parameters<typeof client.managed_accounts.get>[0],
) {
  return {
    queryKey: getManagedAccountsQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.managed_accounts.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useManagedAccounts<
  TData = Extract<Awaited<ReturnType<typeof client.managed_accounts.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.managed_accounts.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.managed_accounts.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.managed_accounts.get>>, { error: null }>['data'],
          ReturnType<typeof getManagedAccountsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.managed_accounts.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getManagedAccountsQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.managed_accounts.get({
          ...clientOptions,
          fetch: { ...clientOptions?.fetch, signal },
        })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPostManagedAccountsMutationKey() {
  return ['managed_accounts', '/managed_accounts', 'POST'] as const
}

export function getPostManagedAccountsMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.managed_accounts.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.managed_accounts.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.managed_accounts.post>[0]
      options?: Parameters<typeof client.managed_accounts.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostManagedAccountsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.managed_accounts.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostManagedAccounts<
  TError = Exclude<Awaited<ReturnType<typeof client.managed_accounts.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.managed_accounts.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.managed_accounts.post>[0]
            options?: Parameters<typeof client.managed_accounts.post>[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostManagedAccountsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getManagedAccountsIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.managed_accounts>[0]>,
) {
  return ['managed_accounts', '/managed_accounts/{id}', toValue(params)] as const
}

export function getManagedAccountsIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.managed_accounts>[0]>,
  options?: Parameters<ReturnType<typeof client.managed_accounts>['get']>[0],
) {
  return {
    queryKey: computed(() => getManagedAccountsIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .managed_accounts(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useManagedAccountsId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.managed_accounts>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.managed_accounts>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.managed_accounts>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.managed_accounts>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.managed_accounts>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getManagedAccountsIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.managed_accounts>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getManagedAccountsIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .managed_accounts(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPostManagedAccountsIdActionsDisableMutationKey() {
  return ['managed_accounts', '/managed_accounts/{id}/actions/disable', 'POST'] as const
}

export function getPostManagedAccountsIdActionsDisableMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.managed_accounts>['actions']['disable']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.managed_accounts>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.managed_accounts>['actions']['disable']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.managed_accounts>['actions']['disable']['post']>[0]
      options?: Parameters<
        ReturnType<typeof client.managed_accounts>['actions']['disable']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostManagedAccountsIdActionsDisableMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .managed_accounts(toValue(params))
        .actions.disable.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostManagedAccountsIdActionsDisable<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.managed_accounts>['actions']['disable']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.managed_accounts>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.managed_accounts>['actions']['disable']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<
              ReturnType<typeof client.managed_accounts>['actions']['disable']['post']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.managed_accounts>['actions']['disable']['post']
            >[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostManagedAccountsIdActionsDisableMutationOptions<
    TError,
    TOnMutateResult
  >(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostManagedAccountsIdActionsEnableMutationKey() {
  return ['managed_accounts', '/managed_accounts/{id}/actions/enable', 'POST'] as const
}

export function getPostManagedAccountsIdActionsEnableMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.managed_accounts>['actions']['enable']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.managed_accounts>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.managed_accounts>['actions']['enable']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.managed_accounts>['actions']['enable']['post']>[0]
      options?: Parameters<
        ReturnType<typeof client.managed_accounts>['actions']['enable']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostManagedAccountsIdActionsEnableMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .managed_accounts(toValue(params))
        .actions.enable.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostManagedAccountsIdActionsEnable<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.managed_accounts>['actions']['enable']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.managed_accounts>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.managed_accounts>['actions']['enable']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<
              ReturnType<typeof client.managed_accounts>['actions']['enable']['post']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.managed_accounts>['actions']['enable']['post']
            >[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostManagedAccountsIdActionsEnableMutationOptions<
    TError,
    TOnMutateResult
  >(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getMediaQueryKey() {
  return ['media', '/media'] as const
}

export function getMediaQueryOptions(options?: Parameters<typeof client.media.get>[0]) {
  return {
    queryKey: getMediaQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.media.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useMedia<
  TData = Extract<Awaited<ReturnType<typeof client.media.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.media.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.media.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.media.get>>, { error: null }>['data'],
          ReturnType<typeof getMediaQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.media.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getMediaQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.media.get({
          ...clientOptions,
          fetch: { ...clientOptions?.fetch, signal },
        })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPostMediaMutationKey() {
  return ['media', '/media', 'POST'] as const
}

export function getPostMediaMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.media.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.media.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.media.post>[0]
      options?: Parameters<typeof client.media.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostMediaMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.media.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostMedia<
  TError = Exclude<Awaited<ReturnType<typeof client.media.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.media.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.media.post>[0]
            options?: Parameters<typeof client.media.post>[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostMediaMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getMediaMediaNameQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.media>[0]>,
) {
  return ['media', '/media/{media_name}', toValue(params)] as const
}

export function getMediaMediaNameQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.media>[0]>,
  options?: Parameters<ReturnType<typeof client.media>['get']>[0],
) {
  return {
    queryKey: computed(() => getMediaMediaNameQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .media(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useMediaMediaName<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.media>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.media>['get']>>['error'], null>,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.media>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.media>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.media>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getMediaMediaNameQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.media>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getMediaMediaNameQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .media(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPutMediaMediaNameMutationKey() {
  return ['media', '/media/{media_name}', 'PUT'] as const
}

export function getPutMediaMediaNameMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.media>['put']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.media>[0]>) {
  return mutationOptions<
    Extract<Awaited<ReturnType<ReturnType<typeof client.media>['put']>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.media>['put']>[0]
      options?: Parameters<ReturnType<typeof client.media>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutMediaMediaNameMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.media(toValue(params)).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutMediaMediaName<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.media>['put']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.media>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.media>['put']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.media>['put']>[0]
            options?: Parameters<ReturnType<typeof client.media>['put']>[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutMediaMediaNameMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDeleteMediaMediaNameMutationKey() {
  return ['media', '/media/{media_name}', 'DELETE'] as const
}

export function getDeleteMediaMediaNameMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.media>['delete']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.media>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.media>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.media>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.media>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteMediaMediaNameMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.media(toValue(params)).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteMediaMediaName<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.media>['delete']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.media>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.media>['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.media>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.media>['delete']>[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteMediaMediaNameMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getMediaMediaNameDownloadQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.media>[0]>,
) {
  return ['media', '/media/{media_name}/download', toValue(params)] as const
}

export function getMediaMediaNameDownloadQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.media>[0]>,
  options?: Parameters<ReturnType<typeof client.media>['download']['get']>[0],
) {
  return {
    queryKey: computed(() => getMediaMediaNameDownloadQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .media(toValue(params))
        .download.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useMediaMediaNameDownload<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.media>['download']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.media>['download']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.media>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.media>['download']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.media>['download']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getMediaMediaNameDownloadQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.media>['download']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getMediaMediaNameDownloadQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .media(toValue(params))
          .download.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getMessageDetailRecordsQueryKey(
  options: Parameters<typeof client.message_detail_records.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['message_detail_records', '/message_detail_records', keyArgs] as const
}

export function getMessageDetailRecordsQueryOptions(
  options: Parameters<typeof client.message_detail_records.get>[0],
) {
  return {
    queryKey: getMessageDetailRecordsQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.message_detail_records.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useMessageDetailRecords<
  TData = Extract<
    Awaited<ReturnType<typeof client.message_detail_records.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.message_detail_records.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.message_detail_records.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.message_detail_records.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getMessageDetailRecordsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.message_detail_records.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getMessageDetailRecordsQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.message_detail_records.get({
          ...clientOptions,
          fetch: { ...clientOptions.fetch, signal },
        })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getMessageDetailRecordsIdMessageBodyQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.message_detail_records>[0]>,
) {
  return [
    'message_detail_records',
    '/message_detail_records/{id}/message_body',
    toValue(params),
  ] as const
}

export function getMessageDetailRecordsIdMessageBodyQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.message_detail_records>[0]>,
  options?: Parameters<ReturnType<typeof client.message_detail_records>['message_body']['get']>[0],
) {
  return {
    queryKey: computed(() => getMessageDetailRecordsIdMessageBodyQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .message_detail_records(toValue(params))
        .message_body.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useMessageDetailRecordsIdMessageBody<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.message_detail_records>['message_body']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.message_detail_records>['message_body']['get']>
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.message_detail_records>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.message_detail_records>['message_body']['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.message_detail_records>['message_body']['get']>
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getMessageDetailRecordsIdMessageBodyQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.message_detail_records>['message_body']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getMessageDetailRecordsIdMessageBodyQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .message_detail_records(toValue(params))
          .message_body.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPostMessagesMutationKey() {
  return ['messages', '/messages', 'POST'] as const
}

export function getPostMessagesMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.messages.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.messages.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.messages.post>[0]
      options?: Parameters<typeof client.messages.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostMessagesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.messages.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostMessages<
  TError = Exclude<Awaited<ReturnType<typeof client.messages.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.messages.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.messages.post>[0]
            options?: Parameters<typeof client.messages.post>[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostMessagesMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostMessagesLongCodeMutationKey() {
  return ['messages', '/messages/long_code', 'POST'] as const
}

export function getPostMessagesLongCodeMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.messages.long_code.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.messages.long_code.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.messages.long_code.post>[0]
      options?: Parameters<typeof client.messages.long_code.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostMessagesLongCodeMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.messages.long_code.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostMessagesLongCode<
  TError = Exclude<Awaited<ReturnType<typeof client.messages.long_code.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.messages.long_code.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.messages.long_code.post>[0]
            options?: Parameters<typeof client.messages.long_code.post>[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostMessagesLongCodeMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostMessagesNumberPoolMutationKey() {
  return ['messages', '/messages/number_pool', 'POST'] as const
}

export function getPostMessagesNumberPoolMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.messages.number_pool.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.messages.number_pool.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.messages.number_pool.post>[0]
      options?: Parameters<typeof client.messages.number_pool.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostMessagesNumberPoolMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.messages.number_pool.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostMessagesNumberPool<
  TError = Exclude<Awaited<ReturnType<typeof client.messages.number_pool.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.messages.number_pool.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.messages.number_pool.post>[0]
            options?: Parameters<typeof client.messages.number_pool.post>[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostMessagesNumberPoolMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostMessagesShortCodeMutationKey() {
  return ['messages', '/messages/short_code', 'POST'] as const
}

export function getPostMessagesShortCodeMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.messages.short_code.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.messages.short_code.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.messages.short_code.post>[0]
      options?: Parameters<typeof client.messages.short_code.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostMessagesShortCodeMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.messages.short_code.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostMessagesShortCode<
  TError = Exclude<Awaited<ReturnType<typeof client.messages.short_code.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.messages.short_code.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.messages.short_code.post>[0]
            options?: Parameters<typeof client.messages.short_code.post>[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostMessagesShortCodeMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getMessagesIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.messages>[0]>,
) {
  return ['messages', '/messages/{id}', toValue(params)] as const
}

export function getMessagesIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.messages>[0]>,
  options?: Parameters<ReturnType<typeof client.messages>['get']>[0],
) {
  return {
    queryKey: computed(() => getMessagesIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .messages(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useMessagesId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.messages>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.messages>['get']>>['error'], null>,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.messages>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.messages>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.messages>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getMessagesIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.messages>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getMessagesIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .messages(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getMessagingHostedNumberOrdersQueryKey(
  options?: Parameters<typeof client.messaging_hosted_number_orders.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['messaging_hosted_number_orders', '/messaging_hosted_number_orders', keyArgs] as const
}

export function getMessagingHostedNumberOrdersQueryOptions(
  options?: Parameters<typeof client.messaging_hosted_number_orders.get>[0],
) {
  return {
    queryKey: getMessagingHostedNumberOrdersQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.messaging_hosted_number_orders.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useMessagingHostedNumberOrders<
  TData = Extract<
    Awaited<ReturnType<typeof client.messaging_hosted_number_orders.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.messaging_hosted_number_orders.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.messaging_hosted_number_orders.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.messaging_hosted_number_orders.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getMessagingHostedNumberOrdersQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.messaging_hosted_number_orders.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getMessagingHostedNumberOrdersQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.messaging_hosted_number_orders.get({
          ...clientOptions,
          fetch: { ...clientOptions?.fetch, signal },
        })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPostMessagingHostedNumberOrdersMutationKey() {
  return ['messaging_hosted_number_orders', '/messaging_hosted_number_orders', 'POST'] as const
}

export function getPostMessagingHostedNumberOrdersMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.messaging_hosted_number_orders.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.messaging_hosted_number_orders.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.messaging_hosted_number_orders.post>[0]
      options?: Parameters<typeof client.messaging_hosted_number_orders.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostMessagingHostedNumberOrdersMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.messaging_hosted_number_orders.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostMessagingHostedNumberOrders<
  TError = Exclude<
    Awaited<ReturnType<typeof client.messaging_hosted_number_orders.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.messaging_hosted_number_orders.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.messaging_hosted_number_orders.post>[0]
            options?: Parameters<typeof client.messaging_hosted_number_orders.post>[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostMessagingHostedNumberOrdersMutationOptions<
    TError,
    TOnMutateResult
  >()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getMessagingHostedNumberOrdersIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.messaging_hosted_number_orders>[0]>,
) {
  return [
    'messaging_hosted_number_orders',
    '/messaging_hosted_number_orders/{id}',
    toValue(params),
  ] as const
}

export function getMessagingHostedNumberOrdersIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.messaging_hosted_number_orders>[0]>,
  options?: Parameters<ReturnType<typeof client.messaging_hosted_number_orders>['get']>[0],
) {
  return {
    queryKey: computed(() => getMessagingHostedNumberOrdersIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .messaging_hosted_number_orders(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useMessagingHostedNumberOrdersId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.messaging_hosted_number_orders>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.messaging_hosted_number_orders>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.messaging_hosted_number_orders>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.messaging_hosted_number_orders>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.messaging_hosted_number_orders>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getMessagingHostedNumberOrdersIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.messaging_hosted_number_orders>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getMessagingHostedNumberOrdersIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .messaging_hosted_number_orders(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPostMessagingHostedNumberOrdersIdActionsFileUploadMutationKey() {
  return [
    'messaging_hosted_number_orders',
    '/messaging_hosted_number_orders/{id}/actions/file_upload',
    'POST',
  ] as const
}

export function getPostMessagingHostedNumberOrdersIdActionsFileUploadMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<typeof client.messaging_hosted_number_orders>['actions']['file_upload']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.messaging_hosted_number_orders>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<typeof client.messaging_hosted_number_orders>['actions']['file_upload']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<typeof client.messaging_hosted_number_orders>['actions']['file_upload']['post']
      >[0]
      options?: Parameters<
        ReturnType<typeof client.messaging_hosted_number_orders>['actions']['file_upload']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostMessagingHostedNumberOrdersIdActionsFileUploadMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .messaging_hosted_number_orders(toValue(params))
        .actions.file_upload.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostMessagingHostedNumberOrdersIdActionsFileUpload<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<typeof client.messaging_hosted_number_orders>['actions']['file_upload']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.messaging_hosted_number_orders>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  typeof client.messaging_hosted_number_orders
                >['actions']['file_upload']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<
                typeof client.messaging_hosted_number_orders
              >['actions']['file_upload']['post']
            >[0]
            options?: Parameters<
              ReturnType<
                typeof client.messaging_hosted_number_orders
              >['actions']['file_upload']['post']
            >[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostMessagingHostedNumberOrdersIdActionsFileUploadMutationOptions<
    TError,
    TOnMutateResult
  >(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDeleteMessagingHostedNumbersIdMutationKey() {
  return ['messaging_hosted_numbers', '/messaging_hosted_numbers/{id}', 'DELETE'] as const
}

export function getDeleteMessagingHostedNumbersIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.messaging_hosted_numbers>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.messaging_hosted_numbers>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.messaging_hosted_numbers>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.messaging_hosted_numbers>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.messaging_hosted_numbers>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteMessagingHostedNumbersIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .messaging_hosted_numbers(toValue(params))
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteMessagingHostedNumbersId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.messaging_hosted_numbers>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.messaging_hosted_numbers>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.messaging_hosted_numbers>['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.messaging_hosted_numbers>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.messaging_hosted_numbers>['delete']>[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteMessagingHostedNumbersIdMutationOptions<
    TError,
    TOnMutateResult
  >(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getMessagingProfileMetricsQueryKey(
  options?: Parameters<typeof client.messaging_profile_metrics.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['messaging_profile_metrics', '/messaging_profile_metrics', keyArgs] as const
}

export function getMessagingProfileMetricsQueryOptions(
  options?: Parameters<typeof client.messaging_profile_metrics.get>[0],
) {
  return {
    queryKey: getMessagingProfileMetricsQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.messaging_profile_metrics.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useMessagingProfileMetrics<
  TData = Extract<
    Awaited<ReturnType<typeof client.messaging_profile_metrics.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.messaging_profile_metrics.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.messaging_profile_metrics.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.messaging_profile_metrics.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getMessagingProfileMetricsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.messaging_profile_metrics.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getMessagingProfileMetricsQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.messaging_profile_metrics.get({
          ...clientOptions,
          fetch: { ...clientOptions?.fetch, signal },
        })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getMessagingProfilesQueryKey(
  options?: Parameters<typeof client.messaging_profiles.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['messaging_profiles', '/messaging_profiles', keyArgs] as const
}

export function getMessagingProfilesQueryOptions(
  options?: Parameters<typeof client.messaging_profiles.get>[0],
) {
  return {
    queryKey: getMessagingProfilesQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.messaging_profiles.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useMessagingProfiles<
  TData = Extract<
    Awaited<ReturnType<typeof client.messaging_profiles.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.messaging_profiles.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.messaging_profiles.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.messaging_profiles.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getMessagingProfilesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.messaging_profiles.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getMessagingProfilesQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.messaging_profiles.get({
          ...clientOptions,
          fetch: { ...clientOptions?.fetch, signal },
        })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPostMessagingProfilesMutationKey() {
  return ['messaging_profiles', '/messaging_profiles', 'POST'] as const
}

export function getPostMessagingProfilesMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.messaging_profiles.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.messaging_profiles.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.messaging_profiles.post>[0]
      options?: Parameters<typeof client.messaging_profiles.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostMessagingProfilesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.messaging_profiles.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostMessagingProfiles<
  TError = Exclude<Awaited<ReturnType<typeof client.messaging_profiles.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.messaging_profiles.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.messaging_profiles.post>[0]
            options?: Parameters<typeof client.messaging_profiles.post>[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostMessagingProfilesMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getMessagingProfilesIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.messaging_profiles>[0]>,
) {
  return ['messaging_profiles', '/messaging_profiles/{id}', toValue(params)] as const
}

export function getMessagingProfilesIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.messaging_profiles>[0]>,
  options?: Parameters<ReturnType<typeof client.messaging_profiles>['get']>[0],
) {
  return {
    queryKey: computed(() => getMessagingProfilesIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .messaging_profiles(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useMessagingProfilesId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.messaging_profiles>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.messaging_profiles>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.messaging_profiles>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.messaging_profiles>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.messaging_profiles>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getMessagingProfilesIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.messaging_profiles>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getMessagingProfilesIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .messaging_profiles(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getDeleteMessagingProfilesIdMutationKey() {
  return ['messaging_profiles', '/messaging_profiles/{id}', 'DELETE'] as const
}

export function getDeleteMessagingProfilesIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.messaging_profiles>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.messaging_profiles>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.messaging_profiles>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.messaging_profiles>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.messaging_profiles>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteMessagingProfilesIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.messaging_profiles(toValue(params)).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteMessagingProfilesId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.messaging_profiles>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.messaging_profiles>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.messaging_profiles>['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.messaging_profiles>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.messaging_profiles>['delete']>[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteMessagingProfilesIdMutationOptions<TError, TOnMutateResult>(
    params,
  )
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPatchMessagingProfilesIdMutationKey() {
  return ['messaging_profiles', '/messaging_profiles/{id}', 'PATCH'] as const
}

export function getPatchMessagingProfilesIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.messaging_profiles>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.messaging_profiles>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.messaging_profiles>['patch']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.messaging_profiles>['patch']>[0]
      options?: Parameters<ReturnType<typeof client.messaging_profiles>['patch']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchMessagingProfilesIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.messaging_profiles(toValue(params)).patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchMessagingProfilesId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.messaging_profiles>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.messaging_profiles>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.messaging_profiles>['patch']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.messaging_profiles>['patch']>[0]
            options?: Parameters<ReturnType<typeof client.messaging_profiles>['patch']>[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPatchMessagingProfilesIdMutationOptions<TError, TOnMutateResult>(
    params,
  )
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getMessagingProfilesIdMetricsQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.messaging_profiles>[0]>,
  options?: Parameters<ReturnType<typeof client.messaging_profiles>['metrics']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'messaging_profiles',
    '/messaging_profiles/{id}/metrics',
    toValue(params),
    keyArgs,
  ] as const
}

export function getMessagingProfilesIdMetricsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.messaging_profiles>[0]>,
  options?: Parameters<ReturnType<typeof client.messaging_profiles>['metrics']['get']>[0],
) {
  return {
    queryKey: computed(() => getMessagingProfilesIdMetricsQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .messaging_profiles(toValue(params))
        .metrics.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useMessagingProfilesIdMetrics<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.messaging_profiles>['metrics']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.messaging_profiles>['metrics']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.messaging_profiles>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.messaging_profiles>['metrics']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.messaging_profiles>['metrics']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getMessagingProfilesIdMetricsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.messaging_profiles>['metrics']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getMessagingProfilesIdMetricsQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .messaging_profiles(toValue(params))
          .metrics.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getMessagingProfilesIdPhoneNumbersQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.messaging_profiles>[0]>,
  options?: Parameters<ReturnType<typeof client.messaging_profiles>['phone_numbers']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'messaging_profiles',
    '/messaging_profiles/{id}/phone_numbers',
    toValue(params),
    keyArgs,
  ] as const
}

export function getMessagingProfilesIdPhoneNumbersQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.messaging_profiles>[0]>,
  options?: Parameters<ReturnType<typeof client.messaging_profiles>['phone_numbers']['get']>[0],
) {
  return {
    queryKey: computed(() => getMessagingProfilesIdPhoneNumbersQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .messaging_profiles(toValue(params))
        .phone_numbers.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useMessagingProfilesIdPhoneNumbers<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.messaging_profiles>['phone_numbers']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.messaging_profiles>['phone_numbers']['get']>
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.messaging_profiles>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.messaging_profiles>['phone_numbers']['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.messaging_profiles>['phone_numbers']['get']>
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getMessagingProfilesIdPhoneNumbersQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.messaging_profiles>['phone_numbers']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getMessagingProfilesIdPhoneNumbersQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .messaging_profiles(toValue(params))
          .phone_numbers.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getMessagingProfilesIdShortCodesQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.messaging_profiles>[0]>,
  options?: Parameters<ReturnType<typeof client.messaging_profiles>['short_codes']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'messaging_profiles',
    '/messaging_profiles/{id}/short_codes',
    toValue(params),
    keyArgs,
  ] as const
}

export function getMessagingProfilesIdShortCodesQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.messaging_profiles>[0]>,
  options?: Parameters<ReturnType<typeof client.messaging_profiles>['short_codes']['get']>[0],
) {
  return {
    queryKey: computed(() => getMessagingProfilesIdShortCodesQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .messaging_profiles(toValue(params))
        .short_codes.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useMessagingProfilesIdShortCodes<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.messaging_profiles>['short_codes']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.messaging_profiles>['short_codes']['get']>
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.messaging_profiles>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.messaging_profiles>['short_codes']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.messaging_profiles>['short_codes']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getMessagingProfilesIdShortCodesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.messaging_profiles>['short_codes']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getMessagingProfilesIdShortCodesQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .messaging_profiles(toValue(params))
          .short_codes.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getMessagingUrlDomainsQueryKey(
  options?: Parameters<typeof client.messaging_url_domains.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['messaging_url_domains', '/messaging_url_domains', keyArgs] as const
}

export function getMessagingUrlDomainsQueryOptions(
  options?: Parameters<typeof client.messaging_url_domains.get>[0],
) {
  return {
    queryKey: getMessagingUrlDomainsQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.messaging_url_domains.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useMessagingUrlDomains<
  TData = Extract<
    Awaited<ReturnType<typeof client.messaging_url_domains.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.messaging_url_domains.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.messaging_url_domains.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.messaging_url_domains.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getMessagingUrlDomainsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.messaging_url_domains.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getMessagingUrlDomainsQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.messaging_url_domains.get({
          ...clientOptions,
          fetch: { ...clientOptions?.fetch, signal },
        })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getMobileOperatorNetworksQueryKey(
  options?: Parameters<typeof client.mobile_operator_networks.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['mobile_operator_networks', '/mobile_operator_networks', keyArgs] as const
}

export function getMobileOperatorNetworksQueryOptions(
  options?: Parameters<typeof client.mobile_operator_networks.get>[0],
) {
  return {
    queryKey: getMobileOperatorNetworksQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.mobile_operator_networks.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useMobileOperatorNetworks<
  TData = Extract<
    Awaited<ReturnType<typeof client.mobile_operator_networks.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.mobile_operator_networks.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.mobile_operator_networks.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.mobile_operator_networks.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getMobileOperatorNetworksQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.mobile_operator_networks.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getMobileOperatorNetworksQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.mobile_operator_networks.get({
          ...clientOptions,
          fetch: { ...clientOptions?.fetch, signal },
        })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getNotificationChannelsQueryKey(
  options?: Parameters<typeof client.notification_channels.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['notification_channels', '/notification_channels', keyArgs] as const
}

export function getNotificationChannelsQueryOptions(
  options?: Parameters<typeof client.notification_channels.get>[0],
) {
  return {
    queryKey: getNotificationChannelsQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.notification_channels.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useNotificationChannels<
  TData = Extract<
    Awaited<ReturnType<typeof client.notification_channels.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.notification_channels.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.notification_channels.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.notification_channels.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getNotificationChannelsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.notification_channels.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getNotificationChannelsQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.notification_channels.get({
          ...clientOptions,
          fetch: { ...clientOptions?.fetch, signal },
        })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPostNotificationChannelsMutationKey() {
  return ['notification_channels', '/notification_channels', 'POST'] as const
}

export function getPostNotificationChannelsMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.notification_channels.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.notification_channels.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.notification_channels.post>[0]
      options?: Parameters<typeof client.notification_channels.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostNotificationChannelsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.notification_channels.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostNotificationChannels<
  TError = Exclude<Awaited<ReturnType<typeof client.notification_channels.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.notification_channels.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.notification_channels.post>[0]
            options?: Parameters<typeof client.notification_channels.post>[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostNotificationChannelsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getNotificationChannelsIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.notification_channels>[0]>,
) {
  return ['notification_channels', '/notification_channels/{id}', toValue(params)] as const
}

export function getNotificationChannelsIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.notification_channels>[0]>,
  options?: Parameters<ReturnType<typeof client.notification_channels>['get']>[0],
) {
  return {
    queryKey: computed(() => getNotificationChannelsIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .notification_channels(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useNotificationChannelsId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.notification_channels>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.notification_channels>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.notification_channels>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.notification_channels>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.notification_channels>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getNotificationChannelsIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.notification_channels>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getNotificationChannelsIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .notification_channels(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getDeleteNotificationChannelsIdMutationKey() {
  return ['notification_channels', '/notification_channels/{id}', 'DELETE'] as const
}

export function getDeleteNotificationChannelsIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.notification_channels>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.notification_channels>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.notification_channels>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.notification_channels>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.notification_channels>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteNotificationChannelsIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .notification_channels(toValue(params))
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteNotificationChannelsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.notification_channels>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.notification_channels>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.notification_channels>['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.notification_channels>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.notification_channels>['delete']>[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteNotificationChannelsIdMutationOptions<TError, TOnMutateResult>(
    params,
  )
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPatchNotificationChannelsIdMutationKey() {
  return ['notification_channels', '/notification_channels/{id}', 'PATCH'] as const
}

export function getPatchNotificationChannelsIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.notification_channels>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.notification_channels>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.notification_channels>['patch']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.notification_channels>['patch']>[0]
      options?: Parameters<ReturnType<typeof client.notification_channels>['patch']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchNotificationChannelsIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .notification_channels(toValue(params))
        .patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchNotificationChannelsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.notification_channels>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.notification_channels>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.notification_channels>['patch']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.notification_channels>['patch']>[0]
            options?: Parameters<ReturnType<typeof client.notification_channels>['patch']>[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPatchNotificationChannelsIdMutationOptions<TError, TOnMutateResult>(
    params,
  )
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getNotificationEventConditionsQueryKey(
  options?: Parameters<typeof client.notification_event_conditions.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['notification_event_conditions', '/notification_event_conditions', keyArgs] as const
}

export function getNotificationEventConditionsQueryOptions(
  options?: Parameters<typeof client.notification_event_conditions.get>[0],
) {
  return {
    queryKey: getNotificationEventConditionsQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.notification_event_conditions.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useNotificationEventConditions<
  TData = Extract<
    Awaited<ReturnType<typeof client.notification_event_conditions.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.notification_event_conditions.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.notification_event_conditions.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.notification_event_conditions.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getNotificationEventConditionsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.notification_event_conditions.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getNotificationEventConditionsQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.notification_event_conditions.get({
          ...clientOptions,
          fetch: { ...clientOptions?.fetch, signal },
        })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getNotificationEventsQueryKey(
  options?: Parameters<typeof client.notification_events.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['notification_events', '/notification_events', keyArgs] as const
}

export function getNotificationEventsQueryOptions(
  options?: Parameters<typeof client.notification_events.get>[0],
) {
  return {
    queryKey: getNotificationEventsQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.notification_events.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useNotificationEvents<
  TData = Extract<
    Awaited<ReturnType<typeof client.notification_events.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.notification_events.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.notification_events.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.notification_events.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getNotificationEventsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.notification_events.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getNotificationEventsQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.notification_events.get({
          ...clientOptions,
          fetch: { ...clientOptions?.fetch, signal },
        })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getNotificationProfilesQueryKey(
  options?: Parameters<typeof client.notification_profiles.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['notification_profiles', '/notification_profiles', keyArgs] as const
}

export function getNotificationProfilesQueryOptions(
  options?: Parameters<typeof client.notification_profiles.get>[0],
) {
  return {
    queryKey: getNotificationProfilesQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.notification_profiles.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useNotificationProfiles<
  TData = Extract<
    Awaited<ReturnType<typeof client.notification_profiles.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.notification_profiles.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.notification_profiles.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.notification_profiles.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getNotificationProfilesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.notification_profiles.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getNotificationProfilesQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.notification_profiles.get({
          ...clientOptions,
          fetch: { ...clientOptions?.fetch, signal },
        })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPostNotificationProfilesMutationKey() {
  return ['notification_profiles', '/notification_profiles', 'POST'] as const
}

export function getPostNotificationProfilesMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.notification_profiles.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.notification_profiles.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.notification_profiles.post>[0]
      options?: Parameters<typeof client.notification_profiles.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostNotificationProfilesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.notification_profiles.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostNotificationProfiles<
  TError = Exclude<Awaited<ReturnType<typeof client.notification_profiles.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.notification_profiles.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.notification_profiles.post>[0]
            options?: Parameters<typeof client.notification_profiles.post>[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostNotificationProfilesMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getNotificationProfilesIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.notification_profiles>[0]>,
) {
  return ['notification_profiles', '/notification_profiles/{id}', toValue(params)] as const
}

export function getNotificationProfilesIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.notification_profiles>[0]>,
  options?: Parameters<ReturnType<typeof client.notification_profiles>['get']>[0],
) {
  return {
    queryKey: computed(() => getNotificationProfilesIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .notification_profiles(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useNotificationProfilesId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.notification_profiles>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.notification_profiles>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.notification_profiles>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.notification_profiles>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.notification_profiles>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getNotificationProfilesIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.notification_profiles>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getNotificationProfilesIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .notification_profiles(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getDeleteNotificationProfilesIdMutationKey() {
  return ['notification_profiles', '/notification_profiles/{id}', 'DELETE'] as const
}

export function getDeleteNotificationProfilesIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.notification_profiles>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.notification_profiles>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.notification_profiles>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.notification_profiles>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.notification_profiles>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteNotificationProfilesIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .notification_profiles(toValue(params))
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteNotificationProfilesId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.notification_profiles>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.notification_profiles>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.notification_profiles>['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.notification_profiles>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.notification_profiles>['delete']>[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteNotificationProfilesIdMutationOptions<TError, TOnMutateResult>(
    params,
  )
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPatchNotificationProfilesIdMutationKey() {
  return ['notification_profiles', '/notification_profiles/{id}', 'PATCH'] as const
}

export function getPatchNotificationProfilesIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.notification_profiles>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.notification_profiles>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.notification_profiles>['patch']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.notification_profiles>['patch']>[0]
      options?: Parameters<ReturnType<typeof client.notification_profiles>['patch']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchNotificationProfilesIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .notification_profiles(toValue(params))
        .patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchNotificationProfilesId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.notification_profiles>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.notification_profiles>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.notification_profiles>['patch']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.notification_profiles>['patch']>[0]
            options?: Parameters<ReturnType<typeof client.notification_profiles>['patch']>[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPatchNotificationProfilesIdMutationOptions<TError, TOnMutateResult>(
    params,
  )
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getNotificationSettingsQueryKey(
  options?: Parameters<typeof client.notification_settings.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['notification_settings', '/notification_settings', keyArgs] as const
}

export function getNotificationSettingsQueryOptions(
  options?: Parameters<typeof client.notification_settings.get>[0],
) {
  return {
    queryKey: getNotificationSettingsQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.notification_settings.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useNotificationSettings<
  TData = Extract<
    Awaited<ReturnType<typeof client.notification_settings.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.notification_settings.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.notification_settings.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.notification_settings.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getNotificationSettingsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.notification_settings.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getNotificationSettingsQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.notification_settings.get({
          ...clientOptions,
          fetch: { ...clientOptions?.fetch, signal },
        })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPostNotificationSettingsMutationKey() {
  return ['notification_settings', '/notification_settings', 'POST'] as const
}

export function getPostNotificationSettingsMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.notification_settings.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.notification_settings.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.notification_settings.post>[0]
      options?: Parameters<typeof client.notification_settings.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostNotificationSettingsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.notification_settings.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostNotificationSettings<
  TError = Exclude<Awaited<ReturnType<typeof client.notification_settings.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.notification_settings.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.notification_settings.post>[0]
            options?: Parameters<typeof client.notification_settings.post>[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostNotificationSettingsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getNotificationSettingsIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.notification_settings>[0]>,
) {
  return ['notification_settings', '/notification_settings/{id}', toValue(params)] as const
}

export function getNotificationSettingsIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.notification_settings>[0]>,
  options?: Parameters<ReturnType<typeof client.notification_settings>['get']>[0],
) {
  return {
    queryKey: computed(() => getNotificationSettingsIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .notification_settings(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useNotificationSettingsId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.notification_settings>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.notification_settings>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.notification_settings>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.notification_settings>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.notification_settings>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getNotificationSettingsIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.notification_settings>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getNotificationSettingsIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .notification_settings(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getDeleteNotificationSettingsIdMutationKey() {
  return ['notification_settings', '/notification_settings/{id}', 'DELETE'] as const
}

export function getDeleteNotificationSettingsIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.notification_settings>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.notification_settings>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.notification_settings>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.notification_settings>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.notification_settings>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteNotificationSettingsIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .notification_settings(toValue(params))
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteNotificationSettingsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.notification_settings>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.notification_settings>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.notification_settings>['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.notification_settings>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.notification_settings>['delete']>[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteNotificationSettingsIdMutationOptions<TError, TOnMutateResult>(
    params,
  )
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getNumberBlockOrdersQueryKey(
  options?: Parameters<typeof client.number_block_orders.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['number_block_orders', '/number_block_orders', keyArgs] as const
}

export function getNumberBlockOrdersQueryOptions(
  options?: Parameters<typeof client.number_block_orders.get>[0],
) {
  return {
    queryKey: getNumberBlockOrdersQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.number_block_orders.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useNumberBlockOrders<
  TData = Extract<
    Awaited<ReturnType<typeof client.number_block_orders.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.number_block_orders.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.number_block_orders.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.number_block_orders.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getNumberBlockOrdersQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.number_block_orders.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getNumberBlockOrdersQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.number_block_orders.get({
          ...clientOptions,
          fetch: { ...clientOptions?.fetch, signal },
        })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPostNumberBlockOrdersMutationKey() {
  return ['number_block_orders', '/number_block_orders', 'POST'] as const
}

export function getPostNumberBlockOrdersMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.number_block_orders.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.number_block_orders.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.number_block_orders.post>[0]
      options?: Parameters<typeof client.number_block_orders.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostNumberBlockOrdersMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.number_block_orders.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostNumberBlockOrders<
  TError = Exclude<Awaited<ReturnType<typeof client.number_block_orders.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.number_block_orders.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.number_block_orders.post>[0]
            options?: Parameters<typeof client.number_block_orders.post>[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostNumberBlockOrdersMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getNumberBlockOrdersNumberBlockOrderIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.number_block_orders>[0]>,
) {
  return [
    'number_block_orders',
    '/number_block_orders/{number_block_order_id}',
    toValue(params),
  ] as const
}

export function getNumberBlockOrdersNumberBlockOrderIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.number_block_orders>[0]>,
  options?: Parameters<ReturnType<typeof client.number_block_orders>['get']>[0],
) {
  return {
    queryKey: computed(() => getNumberBlockOrdersNumberBlockOrderIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .number_block_orders(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useNumberBlockOrdersNumberBlockOrderId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.number_block_orders>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.number_block_orders>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.number_block_orders>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.number_block_orders>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.number_block_orders>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getNumberBlockOrdersNumberBlockOrderIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.number_block_orders>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getNumberBlockOrdersNumberBlockOrderIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .number_block_orders(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getNumberLookupPhoneNumberQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.number_lookup>[0]>,
  options?: Parameters<ReturnType<typeof client.number_lookup>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['number_lookup', '/number_lookup/{phone_number}', toValue(params), keyArgs] as const
}

export function getNumberLookupPhoneNumberQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.number_lookup>[0]>,
  options?: Parameters<ReturnType<typeof client.number_lookup>['get']>[0],
) {
  return {
    queryKey: computed(() => getNumberLookupPhoneNumberQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .number_lookup(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useNumberLookupPhoneNumber<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.number_lookup>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.number_lookup>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.number_lookup>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.number_lookup>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.number_lookup>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getNumberLookupPhoneNumberQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.number_lookup>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getNumberLookupPhoneNumberQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .number_lookup(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getNumberOrderDocumentsQueryKey(
  options?: Parameters<typeof client.number_order_documents.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['number_order_documents', '/number_order_documents', keyArgs] as const
}

export function getNumberOrderDocumentsQueryOptions(
  options?: Parameters<typeof client.number_order_documents.get>[0],
) {
  return {
    queryKey: getNumberOrderDocumentsQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.number_order_documents.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useNumberOrderDocuments<
  TData = Extract<
    Awaited<ReturnType<typeof client.number_order_documents.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.number_order_documents.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.number_order_documents.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.number_order_documents.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getNumberOrderDocumentsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.number_order_documents.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getNumberOrderDocumentsQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.number_order_documents.get({
          ...clientOptions,
          fetch: { ...clientOptions?.fetch, signal },
        })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPostNumberOrderDocumentsMutationKey() {
  return ['number_order_documents', '/number_order_documents', 'POST'] as const
}

export function getPostNumberOrderDocumentsMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.number_order_documents.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.number_order_documents.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.number_order_documents.post>[0]
      options?: Parameters<typeof client.number_order_documents.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostNumberOrderDocumentsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.number_order_documents.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostNumberOrderDocuments<
  TError = Exclude<Awaited<ReturnType<typeof client.number_order_documents.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.number_order_documents.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.number_order_documents.post>[0]
            options?: Parameters<typeof client.number_order_documents.post>[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostNumberOrderDocumentsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getNumberOrderDocumentsNumberOrderDocumentIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.number_order_documents>[0]>,
) {
  return [
    'number_order_documents',
    '/number_order_documents/{number_order_document_id}',
    toValue(params),
  ] as const
}

export function getNumberOrderDocumentsNumberOrderDocumentIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.number_order_documents>[0]>,
  options?: Parameters<ReturnType<typeof client.number_order_documents>['get']>[0],
) {
  return {
    queryKey: computed(() => getNumberOrderDocumentsNumberOrderDocumentIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .number_order_documents(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useNumberOrderDocumentsNumberOrderDocumentId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.number_order_documents>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.number_order_documents>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.number_order_documents>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.number_order_documents>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.number_order_documents>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getNumberOrderDocumentsNumberOrderDocumentIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.number_order_documents>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getNumberOrderDocumentsNumberOrderDocumentIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .number_order_documents(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPatchNumberOrderDocumentsNumberOrderDocumentIdMutationKey() {
  return [
    'number_order_documents',
    '/number_order_documents/{number_order_document_id}',
    'PATCH',
  ] as const
}

export function getPatchNumberOrderDocumentsNumberOrderDocumentIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.number_order_documents>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.number_order_documents>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.number_order_documents>['patch']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.number_order_documents>['patch']>[0]
      options?: Parameters<ReturnType<typeof client.number_order_documents>['patch']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchNumberOrderDocumentsNumberOrderDocumentIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .number_order_documents(toValue(params))
        .patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchNumberOrderDocumentsNumberOrderDocumentId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.number_order_documents>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.number_order_documents>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.number_order_documents>['patch']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.number_order_documents>['patch']>[0]
            options?: Parameters<ReturnType<typeof client.number_order_documents>['patch']>[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPatchNumberOrderDocumentsNumberOrderDocumentIdMutationOptions<
    TError,
    TOnMutateResult
  >(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getNumberOrderPhoneNumbersQueryKey() {
  return ['number_order_phone_numbers', '/number_order_phone_numbers'] as const
}

export function getNumberOrderPhoneNumbersQueryOptions(
  options?: Parameters<typeof client.number_order_phone_numbers.get>[0],
) {
  return {
    queryKey: getNumberOrderPhoneNumbersQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.number_order_phone_numbers.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useNumberOrderPhoneNumbers<
  TData = Extract<
    Awaited<ReturnType<typeof client.number_order_phone_numbers.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.number_order_phone_numbers.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.number_order_phone_numbers.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.number_order_phone_numbers.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getNumberOrderPhoneNumbersQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.number_order_phone_numbers.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getNumberOrderPhoneNumbersQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.number_order_phone_numbers.get({
          ...clientOptions,
          fetch: { ...clientOptions?.fetch, signal },
        })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getNumberOrderPhoneNumbersNumberOrderPhoneNumberIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.number_order_phone_numbers>[0]>,
) {
  return [
    'number_order_phone_numbers',
    '/number_order_phone_numbers/{number_order_phone_number_id}',
    toValue(params),
  ] as const
}

export function getNumberOrderPhoneNumbersNumberOrderPhoneNumberIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.number_order_phone_numbers>[0]>,
  options?: Parameters<ReturnType<typeof client.number_order_phone_numbers>['get']>[0],
) {
  return {
    queryKey: computed(() => getNumberOrderPhoneNumbersNumberOrderPhoneNumberIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .number_order_phone_numbers(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useNumberOrderPhoneNumbersNumberOrderPhoneNumberId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.number_order_phone_numbers>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.number_order_phone_numbers>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.number_order_phone_numbers>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.number_order_phone_numbers>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.number_order_phone_numbers>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getNumberOrderPhoneNumbersNumberOrderPhoneNumberIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.number_order_phone_numbers>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getNumberOrderPhoneNumbersNumberOrderPhoneNumberIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .number_order_phone_numbers(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPatchNumberOrderPhoneNumbersNumberOrderPhoneNumberIdMutationKey() {
  return [
    'number_order_phone_numbers',
    '/number_order_phone_numbers/{number_order_phone_number_id}',
    'PATCH',
  ] as const
}

export function getPatchNumberOrderPhoneNumbersNumberOrderPhoneNumberIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.number_order_phone_numbers>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.number_order_phone_numbers>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.number_order_phone_numbers>['patch']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.number_order_phone_numbers>['patch']>[0]
      options?: Parameters<ReturnType<typeof client.number_order_phone_numbers>['patch']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchNumberOrderPhoneNumbersNumberOrderPhoneNumberIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .number_order_phone_numbers(toValue(params))
        .patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchNumberOrderPhoneNumbersNumberOrderPhoneNumberId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.number_order_phone_numbers>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.number_order_phone_numbers>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.number_order_phone_numbers>['patch']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.number_order_phone_numbers>['patch']>[0]
            options?: Parameters<ReturnType<typeof client.number_order_phone_numbers>['patch']>[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPatchNumberOrderPhoneNumbersNumberOrderPhoneNumberIdMutationOptions<
    TError,
    TOnMutateResult
  >(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getNumberOrdersQueryKey(options?: Parameters<typeof client.number_orders.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['number_orders', '/number_orders', keyArgs] as const
}

export function getNumberOrdersQueryOptions(
  options?: Parameters<typeof client.number_orders.get>[0],
) {
  return {
    queryKey: getNumberOrdersQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.number_orders.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useNumberOrders<
  TData = Extract<Awaited<ReturnType<typeof client.number_orders.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.number_orders.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.number_orders.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.number_orders.get>>, { error: null }>['data'],
          ReturnType<typeof getNumberOrdersQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.number_orders.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getNumberOrdersQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.number_orders.get({
          ...clientOptions,
          fetch: { ...clientOptions?.fetch, signal },
        })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPostNumberOrdersMutationKey() {
  return ['number_orders', '/number_orders', 'POST'] as const
}

export function getPostNumberOrdersMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.number_orders.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.number_orders.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.number_orders.post>[0]
      options?: Parameters<typeof client.number_orders.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostNumberOrdersMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.number_orders.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostNumberOrders<
  TError = Exclude<Awaited<ReturnType<typeof client.number_orders.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.number_orders.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.number_orders.post>[0]
            options?: Parameters<typeof client.number_orders.post>[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostNumberOrdersMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getNumberOrdersNumberOrderIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.number_orders>[0]>,
) {
  return ['number_orders', '/number_orders/{number_order_id}', toValue(params)] as const
}

export function getNumberOrdersNumberOrderIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.number_orders>[0]>,
  options?: Parameters<ReturnType<typeof client.number_orders>['get']>[0],
) {
  return {
    queryKey: computed(() => getNumberOrdersNumberOrderIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .number_orders(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useNumberOrdersNumberOrderId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.number_orders>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.number_orders>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.number_orders>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.number_orders>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.number_orders>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getNumberOrdersNumberOrderIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.number_orders>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getNumberOrdersNumberOrderIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .number_orders(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPatchNumberOrdersNumberOrderIdMutationKey() {
  return ['number_orders', '/number_orders/{number_order_id}', 'PATCH'] as const
}

export function getPatchNumberOrdersNumberOrderIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.number_orders>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.number_orders>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.number_orders>['patch']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.number_orders>['patch']>[0]
      options?: Parameters<ReturnType<typeof client.number_orders>['patch']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchNumberOrdersNumberOrderIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.number_orders(toValue(params)).patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchNumberOrdersNumberOrderId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.number_orders>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.number_orders>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.number_orders>['patch']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.number_orders>['patch']>[0]
            options?: Parameters<ReturnType<typeof client.number_orders>['patch']>[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPatchNumberOrdersNumberOrderIdMutationOptions<
    TError,
    TOnMutateResult
  >(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getNumberReservationsQueryKey(
  options?: Parameters<typeof client.number_reservations.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['number_reservations', '/number_reservations', keyArgs] as const
}

export function getNumberReservationsQueryOptions(
  options?: Parameters<typeof client.number_reservations.get>[0],
) {
  return {
    queryKey: getNumberReservationsQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.number_reservations.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useNumberReservations<
  TData = Extract<
    Awaited<ReturnType<typeof client.number_reservations.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.number_reservations.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.number_reservations.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.number_reservations.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getNumberReservationsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.number_reservations.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getNumberReservationsQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.number_reservations.get({
          ...clientOptions,
          fetch: { ...clientOptions?.fetch, signal },
        })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPostNumberReservationsMutationKey() {
  return ['number_reservations', '/number_reservations', 'POST'] as const
}

export function getPostNumberReservationsMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.number_reservations.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.number_reservations.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.number_reservations.post>[0]
      options?: Parameters<typeof client.number_reservations.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostNumberReservationsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.number_reservations.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostNumberReservations<
  TError = Exclude<Awaited<ReturnType<typeof client.number_reservations.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.number_reservations.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.number_reservations.post>[0]
            options?: Parameters<typeof client.number_reservations.post>[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostNumberReservationsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getNumberReservationsNumberReservationIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.number_reservations>[0]>,
) {
  return [
    'number_reservations',
    '/number_reservations/{number_reservation_id}',
    toValue(params),
  ] as const
}

export function getNumberReservationsNumberReservationIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.number_reservations>[0]>,
  options?: Parameters<ReturnType<typeof client.number_reservations>['get']>[0],
) {
  return {
    queryKey: computed(() => getNumberReservationsNumberReservationIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .number_reservations(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useNumberReservationsNumberReservationId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.number_reservations>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.number_reservations>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.number_reservations>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.number_reservations>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.number_reservations>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getNumberReservationsNumberReservationIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.number_reservations>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getNumberReservationsNumberReservationIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .number_reservations(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPostNumberReservationsNumberReservationIdActionsExtendMutationKey() {
  return [
    'number_reservations',
    '/number_reservations/{number_reservation_id}/actions/extend',
    'POST',
  ] as const
}

export function getPostNumberReservationsNumberReservationIdActionsExtendMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.number_reservations>['actions']['extend']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.number_reservations>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<typeof client.number_reservations>['actions']['extend']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<typeof client.number_reservations>['actions']['extend']['post']
      >[0]
      options?: Parameters<
        ReturnType<typeof client.number_reservations>['actions']['extend']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostNumberReservationsNumberReservationIdActionsExtendMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .number_reservations(toValue(params))
        .actions.extend.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostNumberReservationsNumberReservationIdActionsExtend<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.number_reservations>['actions']['extend']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.number_reservations>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.number_reservations>['actions']['extend']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<
              ReturnType<typeof client.number_reservations>['actions']['extend']['post']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.number_reservations>['actions']['extend']['post']
            >[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostNumberReservationsNumberReservationIdActionsExtendMutationOptions<
    TError,
    TOnMutateResult
  >(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getOtaUpdatesQueryKey(options?: Parameters<typeof client.ota_updates.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['ota_updates', '/ota_updates', keyArgs] as const
}

export function getOtaUpdatesQueryOptions(options?: Parameters<typeof client.ota_updates.get>[0]) {
  return {
    queryKey: getOtaUpdatesQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.ota_updates.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useOtaUpdates<
  TData = Extract<Awaited<ReturnType<typeof client.ota_updates.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.ota_updates.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.ota_updates.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.ota_updates.get>>, { error: null }>['data'],
          ReturnType<typeof getOtaUpdatesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.ota_updates.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getOtaUpdatesQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.ota_updates.get({
          ...clientOptions,
          fetch: { ...clientOptions?.fetch, signal },
        })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getOtaUpdatesIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.ota_updates>[0]>,
) {
  return ['ota_updates', '/ota_updates/{id}', toValue(params)] as const
}

export function getOtaUpdatesIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.ota_updates>[0]>,
  options?: Parameters<ReturnType<typeof client.ota_updates>['get']>[0],
) {
  return {
    queryKey: computed(() => getOtaUpdatesIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .ota_updates(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useOtaUpdatesId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.ota_updates>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.ota_updates>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.ota_updates>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.ota_updates>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.ota_updates>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getOtaUpdatesIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.ota_updates>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getOtaUpdatesIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .ota_updates(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getOutboundVoiceProfilesQueryKey(
  options?: Parameters<typeof client.outbound_voice_profiles.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['outbound_voice_profiles', '/outbound_voice_profiles', keyArgs] as const
}

export function getOutboundVoiceProfilesQueryOptions(
  options?: Parameters<typeof client.outbound_voice_profiles.get>[0],
) {
  return {
    queryKey: getOutboundVoiceProfilesQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.outbound_voice_profiles.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useOutboundVoiceProfiles<
  TData = Extract<
    Awaited<ReturnType<typeof client.outbound_voice_profiles.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.outbound_voice_profiles.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.outbound_voice_profiles.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.outbound_voice_profiles.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getOutboundVoiceProfilesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.outbound_voice_profiles.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getOutboundVoiceProfilesQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.outbound_voice_profiles.get({
          ...clientOptions,
          fetch: { ...clientOptions?.fetch, signal },
        })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPostOutboundVoiceProfilesMutationKey() {
  return ['outbound_voice_profiles', '/outbound_voice_profiles', 'POST'] as const
}

export function getPostOutboundVoiceProfilesMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.outbound_voice_profiles.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.outbound_voice_profiles.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.outbound_voice_profiles.post>[0]
      options?: Parameters<typeof client.outbound_voice_profiles.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostOutboundVoiceProfilesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.outbound_voice_profiles.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostOutboundVoiceProfiles<
  TError = Exclude<Awaited<ReturnType<typeof client.outbound_voice_profiles.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.outbound_voice_profiles.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.outbound_voice_profiles.post>[0]
            options?: Parameters<typeof client.outbound_voice_profiles.post>[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostOutboundVoiceProfilesMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getOutboundVoiceProfilesIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.outbound_voice_profiles>[0]>,
) {
  return ['outbound_voice_profiles', '/outbound_voice_profiles/{id}', toValue(params)] as const
}

export function getOutboundVoiceProfilesIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.outbound_voice_profiles>[0]>,
  options?: Parameters<ReturnType<typeof client.outbound_voice_profiles>['get']>[0],
) {
  return {
    queryKey: computed(() => getOutboundVoiceProfilesIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .outbound_voice_profiles(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useOutboundVoiceProfilesId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.outbound_voice_profiles>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.outbound_voice_profiles>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.outbound_voice_profiles>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.outbound_voice_profiles>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.outbound_voice_profiles>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getOutboundVoiceProfilesIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.outbound_voice_profiles>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getOutboundVoiceProfilesIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .outbound_voice_profiles(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getDeleteOutboundVoiceProfilesIdMutationKey() {
  return ['outbound_voice_profiles', '/outbound_voice_profiles/{id}', 'DELETE'] as const
}

export function getDeleteOutboundVoiceProfilesIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.outbound_voice_profiles>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.outbound_voice_profiles>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.outbound_voice_profiles>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.outbound_voice_profiles>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.outbound_voice_profiles>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteOutboundVoiceProfilesIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .outbound_voice_profiles(toValue(params))
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteOutboundVoiceProfilesId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.outbound_voice_profiles>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.outbound_voice_profiles>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.outbound_voice_profiles>['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.outbound_voice_profiles>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.outbound_voice_profiles>['delete']>[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteOutboundVoiceProfilesIdMutationOptions<TError, TOnMutateResult>(
    params,
  )
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPatchOutboundVoiceProfilesIdMutationKey() {
  return ['outbound_voice_profiles', '/outbound_voice_profiles/{id}', 'PATCH'] as const
}

export function getPatchOutboundVoiceProfilesIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.outbound_voice_profiles>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.outbound_voice_profiles>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.outbound_voice_profiles>['patch']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.outbound_voice_profiles>['patch']>[0]
      options?: Parameters<ReturnType<typeof client.outbound_voice_profiles>['patch']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchOutboundVoiceProfilesIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .outbound_voice_profiles(toValue(params))
        .patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchOutboundVoiceProfilesId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.outbound_voice_profiles>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.outbound_voice_profiles>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.outbound_voice_profiles>['patch']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.outbound_voice_profiles>['patch']>[0]
            options?: Parameters<ReturnType<typeof client.outbound_voice_profiles>['patch']>[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPatchOutboundVoiceProfilesIdMutationOptions<TError, TOnMutateResult>(
    params,
  )
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPhoneNumberBlocksJobsQueryKey(
  options?: Parameters<typeof client.phone_number_blocks.jobs.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['phone_number_blocks', '/phone_number_blocks/jobs', keyArgs] as const
}

export function getPhoneNumberBlocksJobsQueryOptions(
  options?: Parameters<typeof client.phone_number_blocks.jobs.get>[0],
) {
  return {
    queryKey: getPhoneNumberBlocksJobsQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.phone_number_blocks.jobs.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function usePhoneNumberBlocksJobs<
  TData = Extract<
    Awaited<ReturnType<typeof client.phone_number_blocks.jobs.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.phone_number_blocks.jobs.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.phone_number_blocks.jobs.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.phone_number_blocks.jobs.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getPhoneNumberBlocksJobsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.phone_number_blocks.jobs.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getPhoneNumberBlocksJobsQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.phone_number_blocks.jobs.get({
          ...clientOptions,
          fetch: { ...clientOptions?.fetch, signal },
        })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPostPhoneNumberBlocksJobsDeletePhoneNumberBlockMutationKey() {
  return [
    'phone_number_blocks',
    '/phone_number_blocks/jobs/delete_phone_number_block',
    'POST',
  ] as const
}

export function getPostPhoneNumberBlocksJobsDeletePhoneNumberBlockMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<typeof client.phone_number_blocks.jobs.delete_phone_number_block.post>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.phone_number_blocks.jobs.delete_phone_number_block.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.phone_number_blocks.jobs.delete_phone_number_block.post>[0]
      options?: Parameters<typeof client.phone_number_blocks.jobs.delete_phone_number_block.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostPhoneNumberBlocksJobsDeletePhoneNumberBlockMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.phone_number_blocks.jobs.delete_phone_number_block.post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function usePostPhoneNumberBlocksJobsDeletePhoneNumberBlock<
  TError = Exclude<
    Awaited<
      ReturnType<typeof client.phone_number_blocks.jobs.delete_phone_number_block.post>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<typeof client.phone_number_blocks.jobs.delete_phone_number_block.post>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              typeof client.phone_number_blocks.jobs.delete_phone_number_block.post
            >[0]
            options?: Parameters<
              typeof client.phone_number_blocks.jobs.delete_phone_number_block.post
            >[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostPhoneNumberBlocksJobsDeletePhoneNumberBlockMutationOptions<
    TError,
    TOnMutateResult
  >()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPhoneNumberBlocksJobsIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.phone_number_blocks.jobs>[0]>,
) {
  return ['phone_number_blocks', '/phone_number_blocks/jobs/{id}', toValue(params)] as const
}

export function getPhoneNumberBlocksJobsIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.phone_number_blocks.jobs>[0]>,
  options?: Parameters<ReturnType<typeof client.phone_number_blocks.jobs>['get']>[0],
) {
  return {
    queryKey: computed(() => getPhoneNumberBlocksJobsIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.phone_number_blocks
        .jobs(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function usePhoneNumberBlocksJobsId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.phone_number_blocks.jobs>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.phone_number_blocks.jobs>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.phone_number_blocks.jobs>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.phone_number_blocks.jobs>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.phone_number_blocks.jobs>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getPhoneNumberBlocksJobsIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.phone_number_blocks.jobs>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getPhoneNumberBlocksJobsIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.phone_number_blocks
          .jobs(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPhoneNumbersQueryKey(options?: Parameters<typeof client.phone_numbers.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['phone_numbers', '/phone_numbers', keyArgs] as const
}

export function getPhoneNumbersQueryOptions(
  options?: Parameters<typeof client.phone_numbers.get>[0],
) {
  return {
    queryKey: getPhoneNumbersQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.phone_numbers.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function usePhoneNumbers<
  TData = Extract<Awaited<ReturnType<typeof client.phone_numbers.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.phone_numbers.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.phone_numbers.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.phone_numbers.get>>, { error: null }>['data'],
          ReturnType<typeof getPhoneNumbersQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.phone_numbers.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getPhoneNumbersQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.phone_numbers.get({
          ...clientOptions,
          fetch: { ...clientOptions?.fetch, signal },
        })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPhoneNumbersCsvDownloadsQueryKey(
  options?: Parameters<typeof client.phone_numbers.csv_downloads.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['phone_numbers', '/phone_numbers/csv_downloads', keyArgs] as const
}

export function getPhoneNumbersCsvDownloadsQueryOptions(
  options?: Parameters<typeof client.phone_numbers.csv_downloads.get>[0],
) {
  return {
    queryKey: getPhoneNumbersCsvDownloadsQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.phone_numbers.csv_downloads.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function usePhoneNumbersCsvDownloads<
  TData = Extract<
    Awaited<ReturnType<typeof client.phone_numbers.csv_downloads.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.phone_numbers.csv_downloads.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.phone_numbers.csv_downloads.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.phone_numbers.csv_downloads.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getPhoneNumbersCsvDownloadsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.phone_numbers.csv_downloads.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getPhoneNumbersCsvDownloadsQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.phone_numbers.csv_downloads.get({
          ...clientOptions,
          fetch: { ...clientOptions?.fetch, signal },
        })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPostPhoneNumbersCsvDownloadsMutationKey() {
  return ['phone_numbers', '/phone_numbers/csv_downloads', 'POST'] as const
}

export function getPostPhoneNumbersCsvDownloadsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.phone_numbers.csv_downloads.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.phone_numbers.csv_downloads.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<typeof client.phone_numbers.csv_downloads.post>[0]
      options?: Parameters<typeof client.phone_numbers.csv_downloads.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostPhoneNumbersCsvDownloadsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.phone_numbers.csv_downloads.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostPhoneNumbersCsvDownloads<
  TError = Exclude<
    Awaited<ReturnType<typeof client.phone_numbers.csv_downloads.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.phone_numbers.csv_downloads.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<typeof client.phone_numbers.csv_downloads.post>[0]
            options?: Parameters<typeof client.phone_numbers.csv_downloads.post>[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostPhoneNumbersCsvDownloadsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPhoneNumbersCsvDownloadsIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.phone_numbers.csv_downloads>[0]>,
) {
  return ['phone_numbers', '/phone_numbers/csv_downloads/{id}', toValue(params)] as const
}

export function getPhoneNumbersCsvDownloadsIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.phone_numbers.csv_downloads>[0]>,
  options?: Parameters<ReturnType<typeof client.phone_numbers.csv_downloads>['get']>[0],
) {
  return {
    queryKey: computed(() => getPhoneNumbersCsvDownloadsIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.phone_numbers
        .csv_downloads(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function usePhoneNumbersCsvDownloadsId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.phone_numbers.csv_downloads>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.phone_numbers.csv_downloads>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.phone_numbers.csv_downloads>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.phone_numbers.csv_downloads>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.phone_numbers.csv_downloads>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getPhoneNumbersCsvDownloadsIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.phone_numbers.csv_downloads>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getPhoneNumbersCsvDownloadsIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.phone_numbers
          .csv_downloads(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPhoneNumbersInboundChannelsQueryKey() {
  return ['phone_numbers', '/phone_numbers/inbound_channels'] as const
}

export function getPhoneNumbersInboundChannelsQueryOptions(
  options?: Parameters<typeof client.phone_numbers.inbound_channels.get>[0],
) {
  return {
    queryKey: getPhoneNumbersInboundChannelsQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.phone_numbers.inbound_channels.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function usePhoneNumbersInboundChannels<
  TData = Extract<
    Awaited<ReturnType<typeof client.phone_numbers.inbound_channels.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.phone_numbers.inbound_channels.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.phone_numbers.inbound_channels.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.phone_numbers.inbound_channels.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getPhoneNumbersInboundChannelsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.phone_numbers.inbound_channels.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getPhoneNumbersInboundChannelsQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.phone_numbers.inbound_channels.get({
          ...clientOptions,
          fetch: { ...clientOptions?.fetch, signal },
        })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPatchPhoneNumbersInboundChannelsMutationKey() {
  return ['phone_numbers', '/phone_numbers/inbound_channels', 'PATCH'] as const
}

export function getPatchPhoneNumbersInboundChannelsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.phone_numbers.inbound_channels.patch>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.phone_numbers.inbound_channels.patch>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.phone_numbers.inbound_channels.patch>[0]
      options?: Parameters<typeof client.phone_numbers.inbound_channels.patch>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchPhoneNumbersInboundChannelsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.phone_numbers.inbound_channels.patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchPhoneNumbersInboundChannels<
  TError = Exclude<
    Awaited<ReturnType<typeof client.phone_numbers.inbound_channels.patch>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.phone_numbers.inbound_channels.patch>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.phone_numbers.inbound_channels.patch>[0]
            options?: Parameters<typeof client.phone_numbers.inbound_channels.patch>[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPatchPhoneNumbersInboundChannelsMutationOptions<
    TError,
    TOnMutateResult
  >()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPhoneNumbersJobsQueryKey(
  options?: Parameters<typeof client.phone_numbers.jobs.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['phone_numbers', '/phone_numbers/jobs', keyArgs] as const
}

export function getPhoneNumbersJobsQueryOptions(
  options?: Parameters<typeof client.phone_numbers.jobs.get>[0],
) {
  return {
    queryKey: getPhoneNumbersJobsQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.phone_numbers.jobs.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function usePhoneNumbersJobs<
  TData = Extract<
    Awaited<ReturnType<typeof client.phone_numbers.jobs.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.phone_numbers.jobs.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.phone_numbers.jobs.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.phone_numbers.jobs.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getPhoneNumbersJobsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.phone_numbers.jobs.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getPhoneNumbersJobsQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.phone_numbers.jobs.get({
          ...clientOptions,
          fetch: { ...clientOptions?.fetch, signal },
        })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPostPhoneNumbersJobsDeletePhoneNumbersMutationKey() {
  return ['phone_numbers', '/phone_numbers/jobs/delete_phone_numbers', 'POST'] as const
}

export function getPostPhoneNumbersJobsDeletePhoneNumbersMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.phone_numbers.jobs.delete_phone_numbers.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.phone_numbers.jobs.delete_phone_numbers.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.phone_numbers.jobs.delete_phone_numbers.post>[0]
      options?: Parameters<typeof client.phone_numbers.jobs.delete_phone_numbers.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostPhoneNumbersJobsDeletePhoneNumbersMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.phone_numbers.jobs.delete_phone_numbers.post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function usePostPhoneNumbersJobsDeletePhoneNumbers<
  TError = Exclude<
    Awaited<ReturnType<typeof client.phone_numbers.jobs.delete_phone_numbers.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.phone_numbers.jobs.delete_phone_numbers.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.phone_numbers.jobs.delete_phone_numbers.post>[0]
            options?: Parameters<typeof client.phone_numbers.jobs.delete_phone_numbers.post>[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostPhoneNumbersJobsDeletePhoneNumbersMutationOptions<
    TError,
    TOnMutateResult
  >()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostPhoneNumbersJobsUpdateEmergencySettingsMutationKey() {
  return ['phone_numbers', '/phone_numbers/jobs/update_emergency_settings', 'POST'] as const
}

export function getPostPhoneNumbersJobsUpdateEmergencySettingsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.phone_numbers.jobs.update_emergency_settings.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.phone_numbers.jobs.update_emergency_settings.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.phone_numbers.jobs.update_emergency_settings.post>[0]
      options?: Parameters<typeof client.phone_numbers.jobs.update_emergency_settings.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostPhoneNumbersJobsUpdateEmergencySettingsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.phone_numbers.jobs.update_emergency_settings.post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function usePostPhoneNumbersJobsUpdateEmergencySettings<
  TError = Exclude<
    Awaited<ReturnType<typeof client.phone_numbers.jobs.update_emergency_settings.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.phone_numbers.jobs.update_emergency_settings.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.phone_numbers.jobs.update_emergency_settings.post>[0]
            options?: Parameters<typeof client.phone_numbers.jobs.update_emergency_settings.post>[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostPhoneNumbersJobsUpdateEmergencySettingsMutationOptions<
    TError,
    TOnMutateResult
  >()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostPhoneNumbersJobsUpdatePhoneNumbersMutationKey() {
  return ['phone_numbers', '/phone_numbers/jobs/update_phone_numbers', 'POST'] as const
}

export function getPostPhoneNumbersJobsUpdatePhoneNumbersMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.phone_numbers.jobs.update_phone_numbers.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.phone_numbers.jobs.update_phone_numbers.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.phone_numbers.jobs.update_phone_numbers.post>[0]
      options?: Parameters<typeof client.phone_numbers.jobs.update_phone_numbers.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostPhoneNumbersJobsUpdatePhoneNumbersMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.phone_numbers.jobs.update_phone_numbers.post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function usePostPhoneNumbersJobsUpdatePhoneNumbers<
  TError = Exclude<
    Awaited<ReturnType<typeof client.phone_numbers.jobs.update_phone_numbers.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.phone_numbers.jobs.update_phone_numbers.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.phone_numbers.jobs.update_phone_numbers.post>[0]
            options?: Parameters<typeof client.phone_numbers.jobs.update_phone_numbers.post>[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostPhoneNumbersJobsUpdatePhoneNumbersMutationOptions<
    TError,
    TOnMutateResult
  >()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPhoneNumbersJobsIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.phone_numbers.jobs>[0]>,
) {
  return ['phone_numbers', '/phone_numbers/jobs/{id}', toValue(params)] as const
}

export function getPhoneNumbersJobsIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.phone_numbers.jobs>[0]>,
  options?: Parameters<ReturnType<typeof client.phone_numbers.jobs>['get']>[0],
) {
  return {
    queryKey: computed(() => getPhoneNumbersJobsIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.phone_numbers
        .jobs(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function usePhoneNumbersJobsId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.phone_numbers.jobs>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.phone_numbers.jobs>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.phone_numbers.jobs>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.phone_numbers.jobs>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.phone_numbers.jobs>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getPhoneNumbersJobsIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.phone_numbers.jobs>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getPhoneNumbersJobsIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.phone_numbers
          .jobs(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPhoneNumbersMessagingQueryKey(
  options?: Parameters<typeof client.phone_numbers.messaging.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['phone_numbers', '/phone_numbers/messaging', keyArgs] as const
}

export function getPhoneNumbersMessagingQueryOptions(
  options?: Parameters<typeof client.phone_numbers.messaging.get>[0],
) {
  return {
    queryKey: getPhoneNumbersMessagingQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.phone_numbers.messaging.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function usePhoneNumbersMessaging<
  TData = Extract<
    Awaited<ReturnType<typeof client.phone_numbers.messaging.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.phone_numbers.messaging.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.phone_numbers.messaging.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.phone_numbers.messaging.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getPhoneNumbersMessagingQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.phone_numbers.messaging.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getPhoneNumbersMessagingQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.phone_numbers.messaging.get({
          ...clientOptions,
          fetch: { ...clientOptions?.fetch, signal },
        })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPhoneNumbersVoiceQueryKey(
  options?: Parameters<typeof client.phone_numbers.voice.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['phone_numbers', '/phone_numbers/voice', keyArgs] as const
}

export function getPhoneNumbersVoiceQueryOptions(
  options?: Parameters<typeof client.phone_numbers.voice.get>[0],
) {
  return {
    queryKey: getPhoneNumbersVoiceQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.phone_numbers.voice.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function usePhoneNumbersVoice<
  TData = Extract<
    Awaited<ReturnType<typeof client.phone_numbers.voice.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.phone_numbers.voice.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.phone_numbers.voice.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.phone_numbers.voice.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getPhoneNumbersVoiceQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.phone_numbers.voice.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getPhoneNumbersVoiceQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.phone_numbers.voice.get({
          ...clientOptions,
          fetch: { ...clientOptions?.fetch, signal },
        })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPhoneNumbersIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.phone_numbers>[0]>,
) {
  return ['phone_numbers', '/phone_numbers/{id}', toValue(params)] as const
}

export function getPhoneNumbersIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.phone_numbers>[0]>,
  options?: Parameters<ReturnType<typeof client.phone_numbers>['get']>[0],
) {
  return {
    queryKey: computed(() => getPhoneNumbersIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .phone_numbers(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function usePhoneNumbersId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.phone_numbers>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.phone_numbers>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.phone_numbers>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.phone_numbers>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.phone_numbers>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getPhoneNumbersIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.phone_numbers>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getPhoneNumbersIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .phone_numbers(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getDeletePhoneNumbersIdMutationKey() {
  return ['phone_numbers', '/phone_numbers/{id}', 'DELETE'] as const
}

export function getDeletePhoneNumbersIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.phone_numbers>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.phone_numbers>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.phone_numbers>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.phone_numbers>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.phone_numbers>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeletePhoneNumbersIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.phone_numbers(toValue(params)).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeletePhoneNumbersId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.phone_numbers>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.phone_numbers>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.phone_numbers>['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.phone_numbers>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.phone_numbers>['delete']>[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeletePhoneNumbersIdMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPatchPhoneNumbersIdMutationKey() {
  return ['phone_numbers', '/phone_numbers/{id}', 'PATCH'] as const
}

export function getPatchPhoneNumbersIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.phone_numbers>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.phone_numbers>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.phone_numbers>['patch']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.phone_numbers>['patch']>[0]
      options?: Parameters<ReturnType<typeof client.phone_numbers>['patch']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchPhoneNumbersIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.phone_numbers(toValue(params)).patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchPhoneNumbersId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.phone_numbers>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.phone_numbers>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.phone_numbers>['patch']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.phone_numbers>['patch']>[0]
            options?: Parameters<ReturnType<typeof client.phone_numbers>['patch']>[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPatchPhoneNumbersIdMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostPhoneNumbersIdActionsEnableEmergencyMutationKey() {
  return ['phone_numbers', '/phone_numbers/{id}/actions/enable_emergency', 'POST'] as const
}

export function getPostPhoneNumbersIdActionsEnableEmergencyMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.phone_numbers>['actions']['enable_emergency']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.phone_numbers>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<typeof client.phone_numbers>['actions']['enable_emergency']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<typeof client.phone_numbers>['actions']['enable_emergency']['post']
      >[0]
      options?: Parameters<
        ReturnType<typeof client.phone_numbers>['actions']['enable_emergency']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostPhoneNumbersIdActionsEnableEmergencyMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .phone_numbers(toValue(params))
        .actions.enable_emergency.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostPhoneNumbersIdActionsEnableEmergency<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.phone_numbers>['actions']['enable_emergency']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.phone_numbers>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<typeof client.phone_numbers>['actions']['enable_emergency']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<typeof client.phone_numbers>['actions']['enable_emergency']['post']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.phone_numbers>['actions']['enable_emergency']['post']
            >[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostPhoneNumbersIdActionsEnableEmergencyMutationOptions<
    TError,
    TOnMutateResult
  >(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPhoneNumbersIdMessagingQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.phone_numbers>[0]>,
) {
  return ['phone_numbers', '/phone_numbers/{id}/messaging', toValue(params)] as const
}

export function getPhoneNumbersIdMessagingQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.phone_numbers>[0]>,
  options?: Parameters<ReturnType<typeof client.phone_numbers>['messaging']['get']>[0],
) {
  return {
    queryKey: computed(() => getPhoneNumbersIdMessagingQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .phone_numbers(toValue(params))
        .messaging.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function usePhoneNumbersIdMessaging<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.phone_numbers>['messaging']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.phone_numbers>['messaging']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.phone_numbers>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.phone_numbers>['messaging']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.phone_numbers>['messaging']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getPhoneNumbersIdMessagingQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.phone_numbers>['messaging']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getPhoneNumbersIdMessagingQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .phone_numbers(toValue(params))
          .messaging.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPatchPhoneNumbersIdMessagingMutationKey() {
  return ['phone_numbers', '/phone_numbers/{id}/messaging', 'PATCH'] as const
}

export function getPatchPhoneNumbersIdMessagingMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.phone_numbers>['messaging']['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.phone_numbers>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.phone_numbers>['messaging']['patch']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.phone_numbers>['messaging']['patch']>[0]
      options?: Parameters<ReturnType<typeof client.phone_numbers>['messaging']['patch']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchPhoneNumbersIdMessagingMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .phone_numbers(toValue(params))
        .messaging.patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchPhoneNumbersIdMessaging<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.phone_numbers>['messaging']['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.phone_numbers>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.phone_numbers>['messaging']['patch']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.phone_numbers>['messaging']['patch']>[0]
            options?: Parameters<ReturnType<typeof client.phone_numbers>['messaging']['patch']>[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPatchPhoneNumbersIdMessagingMutationOptions<TError, TOnMutateResult>(
    params,
  )
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPhoneNumbersIdVoiceQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.phone_numbers>[0]>,
) {
  return ['phone_numbers', '/phone_numbers/{id}/voice', toValue(params)] as const
}

export function getPhoneNumbersIdVoiceQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.phone_numbers>[0]>,
  options?: Parameters<ReturnType<typeof client.phone_numbers>['voice']['get']>[0],
) {
  return {
    queryKey: computed(() => getPhoneNumbersIdVoiceQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .phone_numbers(toValue(params))
        .voice.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function usePhoneNumbersIdVoice<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.phone_numbers>['voice']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.phone_numbers>['voice']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.phone_numbers>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.phone_numbers>['voice']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.phone_numbers>['voice']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getPhoneNumbersIdVoiceQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.phone_numbers>['voice']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getPhoneNumbersIdVoiceQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .phone_numbers(toValue(params))
          .voice.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPatchPhoneNumbersIdVoiceMutationKey() {
  return ['phone_numbers', '/phone_numbers/{id}/voice', 'PATCH'] as const
}

export function getPatchPhoneNumbersIdVoiceMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.phone_numbers>['voice']['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.phone_numbers>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.phone_numbers>['voice']['patch']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.phone_numbers>['voice']['patch']>[0]
      options?: Parameters<ReturnType<typeof client.phone_numbers>['voice']['patch']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchPhoneNumbersIdVoiceMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.phone_numbers(toValue(params)).voice.patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchPhoneNumbersIdVoice<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.phone_numbers>['voice']['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.phone_numbers>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.phone_numbers>['voice']['patch']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.phone_numbers>['voice']['patch']>[0]
            options?: Parameters<ReturnType<typeof client.phone_numbers>['voice']['patch']>[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPatchPhoneNumbersIdVoiceMutationOptions<TError, TOnMutateResult>(
    params,
  )
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostPortabilityChecksMutationKey() {
  return ['portability_checks', '/portability_checks', 'POST'] as const
}

export function getPostPortabilityChecksMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.portability_checks.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.portability_checks.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.portability_checks.post>[0]
      options?: Parameters<typeof client.portability_checks.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostPortabilityChecksMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.portability_checks.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostPortabilityChecks<
  TError = Exclude<Awaited<ReturnType<typeof client.portability_checks.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.portability_checks.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.portability_checks.post>[0]
            options?: Parameters<typeof client.portability_checks.post>[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostPortabilityChecksMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPortingOrdersQueryKey(
  options?: Parameters<typeof client.porting_orders.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['porting_orders', '/porting_orders', keyArgs] as const
}

export function getPortingOrdersQueryOptions(
  options?: Parameters<typeof client.porting_orders.get>[0],
) {
  return {
    queryKey: getPortingOrdersQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.porting_orders.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function usePortingOrders<
  TData = Extract<Awaited<ReturnType<typeof client.porting_orders.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.porting_orders.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.porting_orders.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.porting_orders.get>>, { error: null }>['data'],
          ReturnType<typeof getPortingOrdersQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.porting_orders.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getPortingOrdersQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.porting_orders.get({
          ...clientOptions,
          fetch: { ...clientOptions?.fetch, signal },
        })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPostPortingOrdersMutationKey() {
  return ['porting_orders', '/porting_orders', 'POST'] as const
}

export function getPostPortingOrdersMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.porting_orders.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.porting_orders.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.porting_orders.post>[0]
      options?: Parameters<typeof client.porting_orders.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostPortingOrdersMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.porting_orders.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostPortingOrders<
  TError = Exclude<Awaited<ReturnType<typeof client.porting_orders.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.porting_orders.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.porting_orders.post>[0]
            options?: Parameters<typeof client.porting_orders.post>[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostPortingOrdersMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPortingOrdersExceptionTypesQueryKey() {
  return ['porting_orders', '/porting_orders/exception_types'] as const
}

export function getPortingOrdersExceptionTypesQueryOptions(
  options?: Parameters<typeof client.porting_orders.exception_types.get>[0],
) {
  return {
    queryKey: getPortingOrdersExceptionTypesQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.porting_orders.exception_types.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function usePortingOrdersExceptionTypes<
  TData = Extract<
    Awaited<ReturnType<typeof client.porting_orders.exception_types.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.porting_orders.exception_types.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.porting_orders.exception_types.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.porting_orders.exception_types.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getPortingOrdersExceptionTypesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.porting_orders.exception_types.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getPortingOrdersExceptionTypesQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.porting_orders.exception_types.get({
          ...clientOptions,
          fetch: { ...clientOptions?.fetch, signal },
        })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPortingOrdersIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.porting_orders>[0]>,
  options?: Parameters<ReturnType<typeof client.porting_orders>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['porting_orders', '/porting_orders/{id}', toValue(params), keyArgs] as const
}

export function getPortingOrdersIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.porting_orders>[0]>,
  options?: Parameters<ReturnType<typeof client.porting_orders>['get']>[0],
) {
  return {
    queryKey: computed(() => getPortingOrdersIdQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .porting_orders(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function usePortingOrdersId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.porting_orders>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.porting_orders>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.porting_orders>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.porting_orders>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.porting_orders>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getPortingOrdersIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.porting_orders>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getPortingOrdersIdQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .porting_orders(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getDeletePortingOrdersIdMutationKey() {
  return ['porting_orders', '/porting_orders/{id}', 'DELETE'] as const
}

export function getDeletePortingOrdersIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.porting_orders>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.porting_orders>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.porting_orders>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.porting_orders>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.porting_orders>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeletePortingOrdersIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.porting_orders(toValue(params)).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeletePortingOrdersId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.porting_orders>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.porting_orders>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.porting_orders>['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.porting_orders>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.porting_orders>['delete']>[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeletePortingOrdersIdMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPatchPortingOrdersIdMutationKey() {
  return ['porting_orders', '/porting_orders/{id}', 'PATCH'] as const
}

export function getPatchPortingOrdersIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.porting_orders>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.porting_orders>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.porting_orders>['patch']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.porting_orders>['patch']>[0]
      options?: Parameters<ReturnType<typeof client.porting_orders>['patch']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchPortingOrdersIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.porting_orders(toValue(params)).patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchPortingOrdersId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.porting_orders>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.porting_orders>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.porting_orders>['patch']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.porting_orders>['patch']>[0]
            options?: Parameters<ReturnType<typeof client.porting_orders>['patch']>[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPatchPortingOrdersIdMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostPortingOrdersIdActionsActivateMutationKey() {
  return ['porting_orders', '/porting_orders/{id}/actions/activate', 'POST'] as const
}

export function getPostPortingOrdersIdActionsActivateMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.porting_orders>['actions']['activate']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.porting_orders>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.porting_orders>['actions']['activate']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.porting_orders>['actions']['activate']['post']>[0]
      options?: Parameters<
        ReturnType<typeof client.porting_orders>['actions']['activate']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostPortingOrdersIdActionsActivateMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .porting_orders(toValue(params))
        .actions.activate.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostPortingOrdersIdActionsActivate<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.porting_orders>['actions']['activate']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.porting_orders>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.porting_orders>['actions']['activate']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<
              ReturnType<typeof client.porting_orders>['actions']['activate']['post']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.porting_orders>['actions']['activate']['post']
            >[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostPortingOrdersIdActionsActivateMutationOptions<
    TError,
    TOnMutateResult
  >(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostPortingOrdersIdActionsCancelMutationKey() {
  return ['porting_orders', '/porting_orders/{id}/actions/cancel', 'POST'] as const
}

export function getPostPortingOrdersIdActionsCancelMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.porting_orders>['actions']['cancel']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.porting_orders>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.porting_orders>['actions']['cancel']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.porting_orders>['actions']['cancel']['post']>[0]
      options?: Parameters<ReturnType<typeof client.porting_orders>['actions']['cancel']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostPortingOrdersIdActionsCancelMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .porting_orders(toValue(params))
        .actions.cancel.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostPortingOrdersIdActionsCancel<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.porting_orders>['actions']['cancel']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.porting_orders>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.porting_orders>['actions']['cancel']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<
              ReturnType<typeof client.porting_orders>['actions']['cancel']['post']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.porting_orders>['actions']['cancel']['post']
            >[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostPortingOrdersIdActionsCancelMutationOptions<
    TError,
    TOnMutateResult
  >(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostPortingOrdersIdActionsConfirmMutationKey() {
  return ['porting_orders', '/porting_orders/{id}/actions/confirm', 'POST'] as const
}

export function getPostPortingOrdersIdActionsConfirmMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.porting_orders>['actions']['confirm']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.porting_orders>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.porting_orders>['actions']['confirm']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.porting_orders>['actions']['confirm']['post']>[0]
      options?: Parameters<
        ReturnType<typeof client.porting_orders>['actions']['confirm']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostPortingOrdersIdActionsConfirmMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .porting_orders(toValue(params))
        .actions.confirm.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostPortingOrdersIdActionsConfirm<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.porting_orders>['actions']['confirm']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.porting_orders>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.porting_orders>['actions']['confirm']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<
              ReturnType<typeof client.porting_orders>['actions']['confirm']['post']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.porting_orders>['actions']['confirm']['post']
            >[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostPortingOrdersIdActionsConfirmMutationOptions<
    TError,
    TOnMutateResult
  >(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPortingOrdersIdActivationJobsQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.porting_orders>[0]>,
  options?: Parameters<ReturnType<typeof client.porting_orders>['activation_jobs']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'porting_orders',
    '/porting_orders/{id}/activation_jobs',
    toValue(params),
    keyArgs,
  ] as const
}

export function getPortingOrdersIdActivationJobsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.porting_orders>[0]>,
  options?: Parameters<ReturnType<typeof client.porting_orders>['activation_jobs']['get']>[0],
) {
  return {
    queryKey: computed(() => getPortingOrdersIdActivationJobsQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .porting_orders(toValue(params))
        .activation_jobs.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function usePortingOrdersIdActivationJobs<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.porting_orders>['activation_jobs']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.porting_orders>['activation_jobs']['get']>
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.porting_orders>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.porting_orders>['activation_jobs']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.porting_orders>['activation_jobs']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getPortingOrdersIdActivationJobsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.porting_orders>['activation_jobs']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getPortingOrdersIdActivationJobsQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .porting_orders(toValue(params))
          .activation_jobs.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPortingOrdersIdActivationJobsActivationJobIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.porting_orders>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.porting_orders>['activation_jobs']>[0]
  >,
) {
  return [
    'porting_orders',
    '/porting_orders/{id}/activation_jobs/{activationJobId}',
    toValue(params),
    toValue(params2),
  ] as const
}

export function getPortingOrdersIdActivationJobsActivationJobIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.porting_orders>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.porting_orders>['activation_jobs']>[0]
  >,
  options?: Parameters<
    ReturnType<ReturnType<typeof client.porting_orders>['activation_jobs']>['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getPortingOrdersIdActivationJobsActivationJobIdQueryKey(params, params2),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .porting_orders(toValue(params))
        .activation_jobs(toValue(params2))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function usePortingOrdersIdActivationJobsActivationJobId<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.porting_orders>['activation_jobs']>['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.porting_orders>['activation_jobs']>['get']>
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.porting_orders>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.porting_orders>['activation_jobs']>[0]
  >,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client.porting_orders>['activation_jobs']>['get']
              >
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client.porting_orders>['activation_jobs']>['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getPortingOrdersIdActivationJobsActivationJobIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.porting_orders>['activation_jobs']>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getPortingOrdersIdActivationJobsActivationJobIdQueryKey(params, params2),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .porting_orders(toValue(params))
          .activation_jobs(toValue(params2))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPortingOrdersIdCommentsQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.porting_orders>[0]>,
  options?: Parameters<ReturnType<typeof client.porting_orders>['comments']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['porting_orders', '/porting_orders/{id}/comments', toValue(params), keyArgs] as const
}

export function getPortingOrdersIdCommentsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.porting_orders>[0]>,
  options?: Parameters<ReturnType<typeof client.porting_orders>['comments']['get']>[0],
) {
  return {
    queryKey: computed(() => getPortingOrdersIdCommentsQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .porting_orders(toValue(params))
        .comments.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function usePortingOrdersIdComments<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.porting_orders>['comments']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.porting_orders>['comments']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.porting_orders>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.porting_orders>['comments']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.porting_orders>['comments']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getPortingOrdersIdCommentsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.porting_orders>['comments']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getPortingOrdersIdCommentsQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .porting_orders(toValue(params))
          .comments.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPostPortingOrdersIdCommentsMutationKey() {
  return ['porting_orders', '/porting_orders/{id}/comments', 'POST'] as const
}

export function getPostPortingOrdersIdCommentsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.porting_orders>['comments']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.porting_orders>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.porting_orders>['comments']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.porting_orders>['comments']['post']>[0]
      options?: Parameters<ReturnType<typeof client.porting_orders>['comments']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostPortingOrdersIdCommentsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .porting_orders(toValue(params))
        .comments.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostPortingOrdersIdComments<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.porting_orders>['comments']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.porting_orders>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.porting_orders>['comments']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.porting_orders>['comments']['post']>[0]
            options?: Parameters<ReturnType<typeof client.porting_orders>['comments']['post']>[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostPortingOrdersIdCommentsMutationOptions<TError, TOnMutateResult>(
    params,
  )
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPortingOrdersIdLoaTemplateQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.porting_orders>[0]>,
) {
  return ['porting_orders', '/porting_orders/{id}/loa_template', toValue(params)] as const
}

export function getPortingOrdersIdLoaTemplateQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.porting_orders>[0]>,
  options?: Parameters<ReturnType<typeof client.porting_orders>['loa_template']['get']>[0],
) {
  return {
    queryKey: computed(() => getPortingOrdersIdLoaTemplateQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .porting_orders(toValue(params))
        .loa_template.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function usePortingOrdersIdLoaTemplate<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.porting_orders>['loa_template']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.porting_orders>['loa_template']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.porting_orders>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.porting_orders>['loa_template']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.porting_orders>['loa_template']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getPortingOrdersIdLoaTemplateQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.porting_orders>['loa_template']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getPortingOrdersIdLoaTemplateQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .porting_orders(toValue(params))
          .loa_template.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPortingPhoneNumbersQueryKey(
  options?: Parameters<typeof client.porting_phone_numbers.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['porting_phone_numbers', '/porting_phone_numbers', keyArgs] as const
}

export function getPortingPhoneNumbersQueryOptions(
  options?: Parameters<typeof client.porting_phone_numbers.get>[0],
) {
  return {
    queryKey: getPortingPhoneNumbersQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.porting_phone_numbers.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function usePortingPhoneNumbers<
  TData = Extract<
    Awaited<ReturnType<typeof client.porting_phone_numbers.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.porting_phone_numbers.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.porting_phone_numbers.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.porting_phone_numbers.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getPortingPhoneNumbersQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.porting_phone_numbers.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getPortingPhoneNumbersQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.porting_phone_numbers.get({
          ...clientOptions,
          fetch: { ...clientOptions?.fetch, signal },
        })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPortoutsQueryKey(options?: Parameters<typeof client.portouts.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['portouts', '/portouts', keyArgs] as const
}

export function getPortoutsQueryOptions(options?: Parameters<typeof client.portouts.get>[0]) {
  return {
    queryKey: getPortoutsQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.portouts.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function usePortouts<
  TData = Extract<Awaited<ReturnType<typeof client.portouts.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.portouts.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.portouts.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.portouts.get>>, { error: null }>['data'],
          ReturnType<typeof getPortoutsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.portouts.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getPortoutsQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.portouts.get({
          ...clientOptions,
          fetch: { ...clientOptions?.fetch, signal },
        })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPortoutsIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.portouts>[0]>,
) {
  return ['portouts', '/portouts/{id}', toValue(params)] as const
}

export function getPortoutsIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.portouts>[0]>,
  options?: Parameters<ReturnType<typeof client.portouts>['get']>[0],
) {
  return {
    queryKey: computed(() => getPortoutsIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .portouts(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function usePortoutsId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.portouts>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.portouts>['get']>>['error'], null>,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.portouts>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.portouts>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.portouts>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getPortoutsIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.portouts>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getPortoutsIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .portouts(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPortoutsIdCommentsQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.portouts>[0]>,
) {
  return ['portouts', '/portouts/{id}/comments', toValue(params)] as const
}

export function getPortoutsIdCommentsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.portouts>[0]>,
  options?: Parameters<ReturnType<typeof client.portouts>['comments']['get']>[0],
) {
  return {
    queryKey: computed(() => getPortoutsIdCommentsQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .portouts(toValue(params))
        .comments.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function usePortoutsIdComments<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.portouts>['comments']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.portouts>['comments']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.portouts>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.portouts>['comments']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.portouts>['comments']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getPortoutsIdCommentsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.portouts>['comments']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getPortoutsIdCommentsQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .portouts(toValue(params))
          .comments.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPostPortoutsIdCommentsMutationKey() {
  return ['portouts', '/portouts/{id}/comments', 'POST'] as const
}

export function getPostPortoutsIdCommentsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.portouts>['comments']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.portouts>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.portouts>['comments']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.portouts>['comments']['post']>[0]
      options?: Parameters<ReturnType<typeof client.portouts>['comments']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostPortoutsIdCommentsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.portouts(toValue(params)).comments.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostPortoutsIdComments<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.portouts>['comments']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.portouts>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.portouts>['comments']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.portouts>['comments']['post']>[0]
            options?: Parameters<ReturnType<typeof client.portouts>['comments']['post']>[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostPortoutsIdCommentsMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPatchPortoutsIdStatusMutationKey() {
  return ['portouts', '/portouts/{id}/{status}', 'PATCH'] as const
}

export function getPatchPortoutsIdStatusMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.portouts>>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.portouts>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.portouts>>[0]>,
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.portouts>>['patch']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<ReturnType<typeof client.portouts>>['patch']>[0]
      options?: Parameters<ReturnType<ReturnType<typeof client.portouts>>['patch']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchPortoutsIdStatusMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .portouts(toValue(params))(toValue(params2))
        .patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchPortoutsIdStatus<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.portouts>>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.portouts>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.portouts>>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.portouts>>['patch']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<ReturnType<typeof client.portouts>>['patch']>[0]
            options?: Parameters<ReturnType<ReturnType<typeof client.portouts>>['patch']>[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPatchPortoutsIdStatusMutationOptions<TError, TOnMutateResult>(
    params,
    params2,
  )
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPrivateWirelessGatewaysQueryKey(
  options?: Parameters<typeof client.private_wireless_gateways.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['private_wireless_gateways', '/private_wireless_gateways', keyArgs] as const
}

export function getPrivateWirelessGatewaysQueryOptions(
  options?: Parameters<typeof client.private_wireless_gateways.get>[0],
) {
  return {
    queryKey: getPrivateWirelessGatewaysQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.private_wireless_gateways.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function usePrivateWirelessGateways<
  TData = Extract<
    Awaited<ReturnType<typeof client.private_wireless_gateways.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.private_wireless_gateways.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.private_wireless_gateways.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.private_wireless_gateways.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getPrivateWirelessGatewaysQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.private_wireless_gateways.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getPrivateWirelessGatewaysQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.private_wireless_gateways.get({
          ...clientOptions,
          fetch: { ...clientOptions?.fetch, signal },
        })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPostPrivateWirelessGatewaysMutationKey() {
  return ['private_wireless_gateways', '/private_wireless_gateways', 'POST'] as const
}

export function getPostPrivateWirelessGatewaysMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.private_wireless_gateways.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.private_wireless_gateways.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.private_wireless_gateways.post>[0]
      options?: Parameters<typeof client.private_wireless_gateways.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostPrivateWirelessGatewaysMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.private_wireless_gateways.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostPrivateWirelessGateways<
  TError = Exclude<
    Awaited<ReturnType<typeof client.private_wireless_gateways.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.private_wireless_gateways.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.private_wireless_gateways.post>[0]
            options?: Parameters<typeof client.private_wireless_gateways.post>[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostPrivateWirelessGatewaysMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPrivateWirelessGatewaysIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.private_wireless_gateways>[0]>,
) {
  return ['private_wireless_gateways', '/private_wireless_gateways/{id}', toValue(params)] as const
}

export function getPrivateWirelessGatewaysIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.private_wireless_gateways>[0]>,
  options?: Parameters<ReturnType<typeof client.private_wireless_gateways>['get']>[0],
) {
  return {
    queryKey: computed(() => getPrivateWirelessGatewaysIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .private_wireless_gateways(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function usePrivateWirelessGatewaysId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.private_wireless_gateways>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.private_wireless_gateways>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.private_wireless_gateways>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.private_wireless_gateways>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.private_wireless_gateways>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getPrivateWirelessGatewaysIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.private_wireless_gateways>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getPrivateWirelessGatewaysIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .private_wireless_gateways(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getDeletePrivateWirelessGatewaysIdMutationKey() {
  return ['private_wireless_gateways', '/private_wireless_gateways/{id}', 'DELETE'] as const
}

export function getDeletePrivateWirelessGatewaysIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.private_wireless_gateways>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.private_wireless_gateways>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.private_wireless_gateways>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.private_wireless_gateways>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.private_wireless_gateways>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeletePrivateWirelessGatewaysIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .private_wireless_gateways(toValue(params))
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeletePrivateWirelessGatewaysId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.private_wireless_gateways>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.private_wireless_gateways>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.private_wireless_gateways>['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.private_wireless_gateways>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.private_wireless_gateways>['delete']>[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeletePrivateWirelessGatewaysIdMutationOptions<
    TError,
    TOnMutateResult
  >(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getQueuesQueueNameQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.queues>[0]>,
) {
  return ['queues', '/queues/{queue_name}', toValue(params)] as const
}

export function getQueuesQueueNameQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.queues>[0]>,
  options?: Parameters<ReturnType<typeof client.queues>['get']>[0],
) {
  return {
    queryKey: computed(() => getQueuesQueueNameQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .queues(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useQueuesQueueName<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.queues>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.queues>['get']>>['error'], null>,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.queues>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.queues>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.queues>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getQueuesQueueNameQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.queues>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getQueuesQueueNameQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .queues(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getQueuesQueueNameCallsQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.queues>[0]>,
  options?: Parameters<ReturnType<typeof client.queues>['calls']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['queues', '/queues/{queue_name}/calls', toValue(params), keyArgs] as const
}

export function getQueuesQueueNameCallsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.queues>[0]>,
  options?: Parameters<ReturnType<typeof client.queues>['calls']['get']>[0],
) {
  return {
    queryKey: computed(() => getQueuesQueueNameCallsQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .queues(toValue(params))
        .calls.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useQueuesQueueNameCalls<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.queues>['calls']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.queues>['calls']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.queues>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.queues>['calls']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.queues>['calls']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getQueuesQueueNameCallsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.queues>['calls']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getQueuesQueueNameCallsQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .queues(toValue(params))
          .calls.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getQueuesQueueNameCallsCallControlIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.queues>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.queues>['calls']>[0]>,
) {
  return [
    'queues',
    '/queues/{queue_name}/calls/{call_control_id}',
    toValue(params),
    toValue(params2),
  ] as const
}

export function getQueuesQueueNameCallsCallControlIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.queues>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.queues>['calls']>[0]>,
  options?: Parameters<ReturnType<ReturnType<typeof client.queues>['calls']>['get']>[0],
) {
  return {
    queryKey: computed(() => getQueuesQueueNameCallsCallControlIdQueryKey(params, params2)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .queues(toValue(params))
        .calls(toValue(params2))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useQueuesQueueNameCallsCallControlId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.queues>['calls']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.queues>['calls']>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.queues>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.queues>['calls']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.queues>['calls']>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.queues>['calls']>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getQueuesQueueNameCallsCallControlIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.queues>['calls']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getQueuesQueueNameCallsCallControlIdQueryKey(params, params2)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .queues(toValue(params))
          .calls(toValue(params2))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getRecordingsQueryKey(options?: Parameters<typeof client.recordings.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['recordings', '/recordings', keyArgs] as const
}

export function getRecordingsQueryOptions(options?: Parameters<typeof client.recordings.get>[0]) {
  return {
    queryKey: getRecordingsQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.recordings.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useRecordings<
  TData = Extract<Awaited<ReturnType<typeof client.recordings.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.recordings.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.recordings.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.recordings.get>>, { error: null }>['data'],
          ReturnType<typeof getRecordingsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.recordings.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getRecordingsQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.recordings.get({
          ...clientOptions,
          fetch: { ...clientOptions?.fetch, signal },
        })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getRecordingsIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.recordings>[0]>,
) {
  return ['recordings', '/recordings/{id}', toValue(params)] as const
}

export function getRecordingsIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.recordings>[0]>,
  options?: Parameters<ReturnType<typeof client.recordings>['get']>[0],
) {
  return {
    queryKey: computed(() => getRecordingsIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .recordings(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useRecordingsId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.recordings>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.recordings>['get']>>['error'], null>,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.recordings>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.recordings>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.recordings>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getRecordingsIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.recordings>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getRecordingsIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .recordings(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getReportsBatchMdrReportsQueryKey(
  options?: Parameters<typeof client.reports.batch_mdr_reports.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['reports', '/reports/batch_mdr_reports', keyArgs] as const
}

export function getReportsBatchMdrReportsQueryOptions(
  options?: Parameters<typeof client.reports.batch_mdr_reports.get>[0],
) {
  return {
    queryKey: getReportsBatchMdrReportsQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.reports.batch_mdr_reports.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useReportsBatchMdrReports<
  TData = Extract<
    Awaited<ReturnType<typeof client.reports.batch_mdr_reports.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.reports.batch_mdr_reports.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.reports.batch_mdr_reports.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.reports.batch_mdr_reports.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getReportsBatchMdrReportsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.reports.batch_mdr_reports.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getReportsBatchMdrReportsQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.reports.batch_mdr_reports.get({
          ...clientOptions,
          fetch: { ...clientOptions?.fetch, signal },
        })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPostReportsBatchMdrReportsMutationKey() {
  return ['reports', '/reports/batch_mdr_reports', 'POST'] as const
}

export function getPostReportsBatchMdrReportsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.reports.batch_mdr_reports.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.reports.batch_mdr_reports.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.reports.batch_mdr_reports.post>[0]
      options?: Parameters<typeof client.reports.batch_mdr_reports.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostReportsBatchMdrReportsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.reports.batch_mdr_reports.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostReportsBatchMdrReports<
  TError = Exclude<
    Awaited<ReturnType<typeof client.reports.batch_mdr_reports.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.reports.batch_mdr_reports.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.reports.batch_mdr_reports.post>[0]
            options?: Parameters<typeof client.reports.batch_mdr_reports.post>[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostReportsBatchMdrReportsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getReportsBatchMdrReportsIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.reports.batch_mdr_reports>[0]>,
) {
  return ['reports', '/reports/batch_mdr_reports/{id}', toValue(params)] as const
}

export function getReportsBatchMdrReportsIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.reports.batch_mdr_reports>[0]>,
  options?: Parameters<ReturnType<typeof client.reports.batch_mdr_reports>['get']>[0],
) {
  return {
    queryKey: computed(() => getReportsBatchMdrReportsIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.reports
        .batch_mdr_reports(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useReportsBatchMdrReportsId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.reports.batch_mdr_reports>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.reports.batch_mdr_reports>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.reports.batch_mdr_reports>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.reports.batch_mdr_reports>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.reports.batch_mdr_reports>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getReportsBatchMdrReportsIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.reports.batch_mdr_reports>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getReportsBatchMdrReportsIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.reports
          .batch_mdr_reports(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getDeleteReportsBatchMdrReportsIdMutationKey() {
  return ['reports', '/reports/batch_mdr_reports/{id}', 'DELETE'] as const
}

export function getDeleteReportsBatchMdrReportsIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.reports.batch_mdr_reports>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.reports.batch_mdr_reports>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.reports.batch_mdr_reports>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.reports.batch_mdr_reports>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.reports.batch_mdr_reports>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteReportsBatchMdrReportsIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.reports
        .batch_mdr_reports(toValue(params))
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteReportsBatchMdrReportsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.reports.batch_mdr_reports>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.reports.batch_mdr_reports>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.reports.batch_mdr_reports>['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.reports.batch_mdr_reports>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.reports.batch_mdr_reports>['delete']>[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteReportsBatchMdrReportsIdMutationOptions<
    TError,
    TOnMutateResult
  >(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getReportsCdrUsageReportsSyncQueryKey(
  options: Parameters<typeof client.reports.cdr_usage_reports.sync.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['reports', '/reports/cdr_usage_reports/sync', keyArgs] as const
}

export function getReportsCdrUsageReportsSyncQueryOptions(
  options: Parameters<typeof client.reports.cdr_usage_reports.sync.get>[0],
) {
  return {
    queryKey: getReportsCdrUsageReportsSyncQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.reports.cdr_usage_reports.sync.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useReportsCdrUsageReportsSync<
  TData = Extract<
    Awaited<ReturnType<typeof client.reports.cdr_usage_reports.sync.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.reports.cdr_usage_reports.sync.get>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.reports.cdr_usage_reports.sync.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.reports.cdr_usage_reports.sync.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getReportsCdrUsageReportsSyncQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.reports.cdr_usage_reports.sync.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getReportsCdrUsageReportsSyncQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.reports.cdr_usage_reports.sync.get({
          ...clientOptions,
          fetch: { ...clientOptions.fetch, signal },
        })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getReportsMdrUsageReportsQueryKey(
  options?: Parameters<typeof client.reports.mdr_usage_reports.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['reports', '/reports/mdr_usage_reports', keyArgs] as const
}

export function getReportsMdrUsageReportsQueryOptions(
  options?: Parameters<typeof client.reports.mdr_usage_reports.get>[0],
) {
  return {
    queryKey: getReportsMdrUsageReportsQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.reports.mdr_usage_reports.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useReportsMdrUsageReports<
  TData = Extract<
    Awaited<ReturnType<typeof client.reports.mdr_usage_reports.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.reports.mdr_usage_reports.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.reports.mdr_usage_reports.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.reports.mdr_usage_reports.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getReportsMdrUsageReportsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.reports.mdr_usage_reports.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getReportsMdrUsageReportsQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.reports.mdr_usage_reports.get({
          ...clientOptions,
          fetch: { ...clientOptions?.fetch, signal },
        })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPostReportsMdrUsageReportsMutationKey() {
  return ['reports', '/reports/mdr_usage_reports', 'POST'] as const
}

export function getPostReportsMdrUsageReportsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.reports.mdr_usage_reports.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.reports.mdr_usage_reports.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.reports.mdr_usage_reports.post>[0]
      options?: Parameters<typeof client.reports.mdr_usage_reports.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostReportsMdrUsageReportsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.reports.mdr_usage_reports.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostReportsMdrUsageReports<
  TError = Exclude<
    Awaited<ReturnType<typeof client.reports.mdr_usage_reports.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.reports.mdr_usage_reports.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.reports.mdr_usage_reports.post>[0]
            options?: Parameters<typeof client.reports.mdr_usage_reports.post>[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostReportsMdrUsageReportsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getReportsMdrUsageReportsSyncQueryKey(
  options: Parameters<typeof client.reports.mdr_usage_reports.sync.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['reports', '/reports/mdr_usage_reports/sync', keyArgs] as const
}

export function getReportsMdrUsageReportsSyncQueryOptions(
  options: Parameters<typeof client.reports.mdr_usage_reports.sync.get>[0],
) {
  return {
    queryKey: getReportsMdrUsageReportsSyncQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.reports.mdr_usage_reports.sync.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useReportsMdrUsageReportsSync<
  TData = Extract<
    Awaited<ReturnType<typeof client.reports.mdr_usage_reports.sync.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.reports.mdr_usage_reports.sync.get>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.reports.mdr_usage_reports.sync.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.reports.mdr_usage_reports.sync.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getReportsMdrUsageReportsSyncQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.reports.mdr_usage_reports.sync.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getReportsMdrUsageReportsSyncQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.reports.mdr_usage_reports.sync.get({
          ...clientOptions,
          fetch: { ...clientOptions.fetch, signal },
        })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getReportsMdrUsageReportsIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.reports.mdr_usage_reports>[0]>,
) {
  return ['reports', '/reports/mdr_usage_reports/{id}', toValue(params)] as const
}

export function getReportsMdrUsageReportsIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.reports.mdr_usage_reports>[0]>,
  options?: Parameters<ReturnType<typeof client.reports.mdr_usage_reports>['get']>[0],
) {
  return {
    queryKey: computed(() => getReportsMdrUsageReportsIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.reports
        .mdr_usage_reports(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useReportsMdrUsageReportsId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.reports.mdr_usage_reports>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.reports.mdr_usage_reports>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.reports.mdr_usage_reports>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.reports.mdr_usage_reports>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.reports.mdr_usage_reports>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getReportsMdrUsageReportsIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.reports.mdr_usage_reports>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getReportsMdrUsageReportsIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.reports
          .mdr_usage_reports(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getDeleteReportsMdrUsageReportsIdMutationKey() {
  return ['reports', '/reports/mdr_usage_reports/{id}', 'DELETE'] as const
}

export function getDeleteReportsMdrUsageReportsIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.reports.mdr_usage_reports>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.reports.mdr_usage_reports>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.reports.mdr_usage_reports>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.reports.mdr_usage_reports>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.reports.mdr_usage_reports>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteReportsMdrUsageReportsIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.reports
        .mdr_usage_reports(toValue(params))
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteReportsMdrUsageReportsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.reports.mdr_usage_reports>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.reports.mdr_usage_reports>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.reports.mdr_usage_reports>['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.reports.mdr_usage_reports>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.reports.mdr_usage_reports>['delete']>[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteReportsMdrUsageReportsIdMutationOptions<
    TError,
    TOnMutateResult
  >(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getReportsMdrsQueryKey(options?: Parameters<typeof client.reports.mdrs.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['reports', '/reports/mdrs', keyArgs] as const
}

export function getReportsMdrsQueryOptions(
  options?: Parameters<typeof client.reports.mdrs.get>[0],
) {
  return {
    queryKey: getReportsMdrsQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.reports.mdrs.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useReportsMdrs<
  TData = Extract<Awaited<ReturnType<typeof client.reports.mdrs.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.reports.mdrs.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.reports.mdrs.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.reports.mdrs.get>>, { error: null }>['data'],
          ReturnType<typeof getReportsMdrsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.reports.mdrs.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getReportsMdrsQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.reports.mdrs.get({
          ...clientOptions,
          fetch: { ...clientOptions?.fetch, signal },
        })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getReportsWdrsQueryKey(options?: Parameters<typeof client.reports.wdrs.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['reports', '/reports/wdrs', keyArgs] as const
}

export function getReportsWdrsQueryOptions(
  options?: Parameters<typeof client.reports.wdrs.get>[0],
) {
  return {
    queryKey: getReportsWdrsQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.reports.wdrs.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useReportsWdrs<
  TData = Extract<Awaited<ReturnType<typeof client.reports.wdrs.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.reports.wdrs.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.reports.wdrs.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.reports.wdrs.get>>, { error: null }>['data'],
          ReturnType<typeof getReportsWdrsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.reports.wdrs.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getReportsWdrsQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.reports.wdrs.get({
          ...clientOptions,
          fetch: { ...clientOptions?.fetch, signal },
        })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getRequirementTypesQueryKey(
  options?: Parameters<typeof client.requirement_types.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['requirement_types', '/requirement_types', keyArgs] as const
}

export function getRequirementTypesQueryOptions(
  options?: Parameters<typeof client.requirement_types.get>[0],
) {
  return {
    queryKey: getRequirementTypesQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.requirement_types.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useRequirementTypes<
  TData = Extract<
    Awaited<ReturnType<typeof client.requirement_types.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.requirement_types.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.requirement_types.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.requirement_types.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getRequirementTypesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.requirement_types.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getRequirementTypesQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.requirement_types.get({
          ...clientOptions,
          fetch: { ...clientOptions?.fetch, signal },
        })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getRequirementTypesIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.requirement_types>[0]>,
) {
  return ['requirement_types', '/requirement_types/{id}', toValue(params)] as const
}

export function getRequirementTypesIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.requirement_types>[0]>,
  options?: Parameters<ReturnType<typeof client.requirement_types>['get']>[0],
) {
  return {
    queryKey: computed(() => getRequirementTypesIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .requirement_types(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useRequirementTypesId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.requirement_types>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.requirement_types>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.requirement_types>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.requirement_types>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.requirement_types>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getRequirementTypesIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.requirement_types>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getRequirementTypesIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .requirement_types(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getRequirementsQueryKey(options?: Parameters<typeof client.requirements.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['requirements', '/requirements', keyArgs] as const
}

export function getRequirementsQueryOptions(
  options?: Parameters<typeof client.requirements.get>[0],
) {
  return {
    queryKey: getRequirementsQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.requirements.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useRequirements<
  TData = Extract<Awaited<ReturnType<typeof client.requirements.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.requirements.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.requirements.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.requirements.get>>, { error: null }>['data'],
          ReturnType<typeof getRequirementsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.requirements.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getRequirementsQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.requirements.get({
          ...clientOptions,
          fetch: { ...clientOptions?.fetch, signal },
        })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getRequirementsIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.requirements>[0]>,
) {
  return ['requirements', '/requirements/{id}', toValue(params)] as const
}

export function getRequirementsIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.requirements>[0]>,
  options?: Parameters<ReturnType<typeof client.requirements>['get']>[0],
) {
  return {
    queryKey: computed(() => getRequirementsIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .requirements(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useRequirementsId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.requirements>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.requirements>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.requirements>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.requirements>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.requirements>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getRequirementsIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.requirements>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getRequirementsIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .requirements(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getRoomParticipantsQueryKey(
  options?: Parameters<typeof client.room_participants.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['room_participants', '/room_participants', keyArgs] as const
}

export function getRoomParticipantsQueryOptions(
  options?: Parameters<typeof client.room_participants.get>[0],
) {
  return {
    queryKey: getRoomParticipantsQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.room_participants.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useRoomParticipants<
  TData = Extract<
    Awaited<ReturnType<typeof client.room_participants.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.room_participants.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.room_participants.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.room_participants.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getRoomParticipantsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.room_participants.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getRoomParticipantsQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.room_participants.get({
          ...clientOptions,
          fetch: { ...clientOptions?.fetch, signal },
        })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getRoomParticipantsRoomParticipantIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.room_participants>[0]>,
) {
  return ['room_participants', '/room_participants/{room_participant_id}', toValue(params)] as const
}

export function getRoomParticipantsRoomParticipantIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.room_participants>[0]>,
  options?: Parameters<ReturnType<typeof client.room_participants>['get']>[0],
) {
  return {
    queryKey: computed(() => getRoomParticipantsRoomParticipantIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .room_participants(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useRoomParticipantsRoomParticipantId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.room_participants>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.room_participants>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.room_participants>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.room_participants>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.room_participants>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getRoomParticipantsRoomParticipantIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.room_participants>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getRoomParticipantsRoomParticipantIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .room_participants(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getRoomSessionsQueryKey(options?: Parameters<typeof client.room_sessions.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['room_sessions', '/room_sessions', keyArgs] as const
}

export function getRoomSessionsQueryOptions(
  options?: Parameters<typeof client.room_sessions.get>[0],
) {
  return {
    queryKey: getRoomSessionsQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.room_sessions.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useRoomSessions<
  TData = Extract<Awaited<ReturnType<typeof client.room_sessions.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.room_sessions.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.room_sessions.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.room_sessions.get>>, { error: null }>['data'],
          ReturnType<typeof getRoomSessionsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.room_sessions.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getRoomSessionsQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.room_sessions.get({
          ...clientOptions,
          fetch: { ...clientOptions?.fetch, signal },
        })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getRoomSessionsRoomSessionIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.room_sessions>[0]>,
  options?: Parameters<ReturnType<typeof client.room_sessions>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['room_sessions', '/room_sessions/{room_session_id}', toValue(params), keyArgs] as const
}

export function getRoomSessionsRoomSessionIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.room_sessions>[0]>,
  options?: Parameters<ReturnType<typeof client.room_sessions>['get']>[0],
) {
  return {
    queryKey: computed(() => getRoomSessionsRoomSessionIdQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .room_sessions(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useRoomSessionsRoomSessionId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.room_sessions>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.room_sessions>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.room_sessions>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.room_sessions>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.room_sessions>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getRoomSessionsRoomSessionIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.room_sessions>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getRoomSessionsRoomSessionIdQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .room_sessions(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getRoomSessionsRoomSessionIdParticipantsQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.room_sessions>[0]>,
  options?: Parameters<ReturnType<typeof client.room_sessions>['participants']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'room_sessions',
    '/room_sessions/{room_session_id}/participants',
    toValue(params),
    keyArgs,
  ] as const
}

export function getRoomSessionsRoomSessionIdParticipantsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.room_sessions>[0]>,
  options?: Parameters<ReturnType<typeof client.room_sessions>['participants']['get']>[0],
) {
  return {
    queryKey: computed(() => getRoomSessionsRoomSessionIdParticipantsQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .room_sessions(toValue(params))
        .participants.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useRoomSessionsRoomSessionIdParticipants<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.room_sessions>['participants']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.room_sessions>['participants']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.room_sessions>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.room_sessions>['participants']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.room_sessions>['participants']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getRoomSessionsRoomSessionIdParticipantsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.room_sessions>['participants']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getRoomSessionsRoomSessionIdParticipantsQueryKey(params, clientOptions),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .room_sessions(toValue(params))
          .participants.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getRoomsQueryKey(options?: Parameters<typeof client.rooms.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['rooms', '/rooms', keyArgs] as const
}

export function getRoomsQueryOptions(options?: Parameters<typeof client.rooms.get>[0]) {
  return {
    queryKey: getRoomsQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.rooms.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useRooms<
  TData = Extract<Awaited<ReturnType<typeof client.rooms.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.rooms.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.rooms.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.rooms.get>>, { error: null }>['data'],
          ReturnType<typeof getRoomsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.rooms.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getRoomsQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.rooms.get({
          ...clientOptions,
          fetch: { ...clientOptions?.fetch, signal },
        })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPostRoomsMutationKey() {
  return ['rooms', '/rooms', 'POST'] as const
}

export function getPostRoomsMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.rooms.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.rooms.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.rooms.post>[0]
      options?: Parameters<typeof client.rooms.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostRoomsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.rooms.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostRooms<
  TError = Exclude<Awaited<ReturnType<typeof client.rooms.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.rooms.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.rooms.post>[0]
            options?: Parameters<typeof client.rooms.post>[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostRoomsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getRoomsRoomIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.rooms>[0]>,
  options?: Parameters<ReturnType<typeof client.rooms>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['rooms', '/rooms/{room_id}', toValue(params), keyArgs] as const
}

export function getRoomsRoomIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.rooms>[0]>,
  options?: Parameters<ReturnType<typeof client.rooms>['get']>[0],
) {
  return {
    queryKey: computed(() => getRoomsRoomIdQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .rooms(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useRoomsRoomId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.rooms>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.rooms>['get']>>['error'], null>,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.rooms>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.rooms>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.rooms>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getRoomsRoomIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.rooms>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getRoomsRoomIdQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .rooms(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getDeleteRoomsRoomIdMutationKey() {
  return ['rooms', '/rooms/{room_id}', 'DELETE'] as const
}

export function getDeleteRoomsRoomIdMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.rooms>['delete']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.rooms>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.rooms>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.rooms>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.rooms>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteRoomsRoomIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.rooms(toValue(params)).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteRoomsRoomId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.rooms>['delete']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.rooms>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.rooms>['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.rooms>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.rooms>['delete']>[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteRoomsRoomIdMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostRoomsRoomIdActionsGenerateJoinClientTokenMutationKey() {
  return ['rooms', '/rooms/{room_id}/actions/generate_join_client_token', 'POST'] as const
}

export function getPostRoomsRoomIdActionsGenerateJoinClientTokenMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.rooms>['actions']['generate_join_client_token']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.rooms>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<typeof client.rooms>['actions']['generate_join_client_token']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<typeof client.rooms>['actions']['generate_join_client_token']['post']
      >[0]
      options?: Parameters<
        ReturnType<typeof client.rooms>['actions']['generate_join_client_token']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostRoomsRoomIdActionsGenerateJoinClientTokenMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .rooms(toValue(params))
        .actions.generate_join_client_token.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostRoomsRoomIdActionsGenerateJoinClientToken<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.rooms>['actions']['generate_join_client_token']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.rooms>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<typeof client.rooms>['actions']['generate_join_client_token']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<typeof client.rooms>['actions']['generate_join_client_token']['post']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.rooms>['actions']['generate_join_client_token']['post']
            >[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostRoomsRoomIdActionsGenerateJoinClientTokenMutationOptions<
    TError,
    TOnMutateResult
  >(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostRoomsRoomIdActionsRefreshClientTokenMutationKey() {
  return ['rooms', '/rooms/{room_id}/actions/refresh_client_token', 'POST'] as const
}

export function getPostRoomsRoomIdActionsRefreshClientTokenMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.rooms>['actions']['refresh_client_token']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.rooms>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<typeof client.rooms>['actions']['refresh_client_token']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<typeof client.rooms>['actions']['refresh_client_token']['post']
      >[0]
      options?: Parameters<
        ReturnType<typeof client.rooms>['actions']['refresh_client_token']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostRoomsRoomIdActionsRefreshClientTokenMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .rooms(toValue(params))
        .actions.refresh_client_token.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostRoomsRoomIdActionsRefreshClientToken<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.rooms>['actions']['refresh_client_token']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.rooms>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.rooms>['actions']['refresh_client_token']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<typeof client.rooms>['actions']['refresh_client_token']['post']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.rooms>['actions']['refresh_client_token']['post']
            >[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostRoomsRoomIdActionsRefreshClientTokenMutationOptions<
    TError,
    TOnMutateResult
  >(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getRoomsRoomIdSessionsQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.rooms>[0]>,
  options?: Parameters<ReturnType<typeof client.rooms>['sessions']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['rooms', '/rooms/{room_id}/sessions', toValue(params), keyArgs] as const
}

export function getRoomsRoomIdSessionsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.rooms>[0]>,
  options?: Parameters<ReturnType<typeof client.rooms>['sessions']['get']>[0],
) {
  return {
    queryKey: computed(() => getRoomsRoomIdSessionsQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .rooms(toValue(params))
        .sessions.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useRoomsRoomIdSessions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.rooms>['sessions']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.rooms>['sessions']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.rooms>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.rooms>['sessions']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.rooms>['sessions']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getRoomsRoomIdSessionsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.rooms>['sessions']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getRoomsRoomIdSessionsQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .rooms(toValue(params))
          .sessions.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getShortCodesQueryKey(options?: Parameters<typeof client.short_codes.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['short_codes', '/short_codes', keyArgs] as const
}

export function getShortCodesQueryOptions(options?: Parameters<typeof client.short_codes.get>[0]) {
  return {
    queryKey: getShortCodesQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.short_codes.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useShortCodes<
  TData = Extract<Awaited<ReturnType<typeof client.short_codes.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.short_codes.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.short_codes.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.short_codes.get>>, { error: null }>['data'],
          ReturnType<typeof getShortCodesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.short_codes.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getShortCodesQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.short_codes.get({
          ...clientOptions,
          fetch: { ...clientOptions?.fetch, signal },
        })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getShortCodesIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.short_codes>[0]>,
) {
  return ['short_codes', '/short_codes/{id}', toValue(params)] as const
}

export function getShortCodesIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.short_codes>[0]>,
  options?: Parameters<ReturnType<typeof client.short_codes>['get']>[0],
) {
  return {
    queryKey: computed(() => getShortCodesIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .short_codes(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useShortCodesId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.short_codes>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.short_codes>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.short_codes>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.short_codes>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.short_codes>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getShortCodesIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.short_codes>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getShortCodesIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .short_codes(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPatchShortCodesIdMutationKey() {
  return ['short_codes', '/short_codes/{id}', 'PATCH'] as const
}

export function getPatchShortCodesIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.short_codes>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.short_codes>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.short_codes>['patch']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.short_codes>['patch']>[0]
      options?: Parameters<ReturnType<typeof client.short_codes>['patch']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchShortCodesIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.short_codes(toValue(params)).patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchShortCodesId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.short_codes>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.short_codes>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.short_codes>['patch']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.short_codes>['patch']>[0]
            options?: Parameters<ReturnType<typeof client.short_codes>['patch']>[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPatchShortCodesIdMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getSimCardGroupActionsQueryKey(
  options?: Parameters<typeof client.sim_card_group_actions.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['sim_card_group_actions', '/sim_card_group_actions', keyArgs] as const
}

export function getSimCardGroupActionsQueryOptions(
  options?: Parameters<typeof client.sim_card_group_actions.get>[0],
) {
  return {
    queryKey: getSimCardGroupActionsQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.sim_card_group_actions.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useSimCardGroupActions<
  TData = Extract<
    Awaited<ReturnType<typeof client.sim_card_group_actions.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.sim_card_group_actions.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.sim_card_group_actions.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.sim_card_group_actions.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getSimCardGroupActionsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.sim_card_group_actions.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getSimCardGroupActionsQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.sim_card_group_actions.get({
          ...clientOptions,
          fetch: { ...clientOptions?.fetch, signal },
        })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getSimCardGroupActionsIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.sim_card_group_actions>[0]>,
) {
  return ['sim_card_group_actions', '/sim_card_group_actions/{id}', toValue(params)] as const
}

export function getSimCardGroupActionsIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.sim_card_group_actions>[0]>,
  options?: Parameters<ReturnType<typeof client.sim_card_group_actions>['get']>[0],
) {
  return {
    queryKey: computed(() => getSimCardGroupActionsIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .sim_card_group_actions(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useSimCardGroupActionsId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.sim_card_group_actions>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.sim_card_group_actions>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.sim_card_group_actions>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.sim_card_group_actions>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.sim_card_group_actions>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getSimCardGroupActionsIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.sim_card_group_actions>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getSimCardGroupActionsIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .sim_card_group_actions(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getSimCardGroupsQueryKey(
  options?: Parameters<typeof client.sim_card_groups.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['sim_card_groups', '/sim_card_groups', keyArgs] as const
}

export function getSimCardGroupsQueryOptions(
  options?: Parameters<typeof client.sim_card_groups.get>[0],
) {
  return {
    queryKey: getSimCardGroupsQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.sim_card_groups.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useSimCardGroups<
  TData = Extract<Awaited<ReturnType<typeof client.sim_card_groups.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.sim_card_groups.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.sim_card_groups.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.sim_card_groups.get>>, { error: null }>['data'],
          ReturnType<typeof getSimCardGroupsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.sim_card_groups.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getSimCardGroupsQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.sim_card_groups.get({
          ...clientOptions,
          fetch: { ...clientOptions?.fetch, signal },
        })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPostSimCardGroupsMutationKey() {
  return ['sim_card_groups', '/sim_card_groups', 'POST'] as const
}

export function getPostSimCardGroupsMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.sim_card_groups.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.sim_card_groups.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.sim_card_groups.post>[0]
      options?: Parameters<typeof client.sim_card_groups.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostSimCardGroupsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.sim_card_groups.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostSimCardGroups<
  TError = Exclude<Awaited<ReturnType<typeof client.sim_card_groups.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.sim_card_groups.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.sim_card_groups.post>[0]
            options?: Parameters<typeof client.sim_card_groups.post>[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostSimCardGroupsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getSimCardGroupsIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.sim_card_groups>[0]>,
) {
  return ['sim_card_groups', '/sim_card_groups/{id}', toValue(params)] as const
}

export function getSimCardGroupsIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.sim_card_groups>[0]>,
  options?: Parameters<ReturnType<typeof client.sim_card_groups>['get']>[0],
) {
  return {
    queryKey: computed(() => getSimCardGroupsIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .sim_card_groups(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useSimCardGroupsId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.sim_card_groups>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.sim_card_groups>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.sim_card_groups>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.sim_card_groups>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.sim_card_groups>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getSimCardGroupsIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.sim_card_groups>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getSimCardGroupsIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .sim_card_groups(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getDeleteSimCardGroupsIdMutationKey() {
  return ['sim_card_groups', '/sim_card_groups/{id}', 'DELETE'] as const
}

export function getDeleteSimCardGroupsIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.sim_card_groups>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.sim_card_groups>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.sim_card_groups>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.sim_card_groups>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.sim_card_groups>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteSimCardGroupsIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.sim_card_groups(toValue(params)).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteSimCardGroupsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.sim_card_groups>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.sim_card_groups>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.sim_card_groups>['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.sim_card_groups>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.sim_card_groups>['delete']>[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteSimCardGroupsIdMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPatchSimCardGroupsIdMutationKey() {
  return ['sim_card_groups', '/sim_card_groups/{id}', 'PATCH'] as const
}

export function getPatchSimCardGroupsIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.sim_card_groups>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.sim_card_groups>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.sim_card_groups>['patch']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.sim_card_groups>['patch']>[0]
      options?: Parameters<ReturnType<typeof client.sim_card_groups>['patch']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchSimCardGroupsIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.sim_card_groups(toValue(params)).patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchSimCardGroupsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.sim_card_groups>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.sim_card_groups>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.sim_card_groups>['patch']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.sim_card_groups>['patch']>[0]
            options?: Parameters<ReturnType<typeof client.sim_card_groups>['patch']>[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPatchSimCardGroupsIdMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostSimCardGroupsIdActionsRemovePrivateWirelessGatewayMutationKey() {
  return [
    'sim_card_groups',
    '/sim_card_groups/{id}/actions/remove_private_wireless_gateway',
    'POST',
  ] as const
}

export function getPostSimCardGroupsIdActionsRemovePrivateWirelessGatewayMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          typeof client.sim_card_groups
        >['actions']['remove_private_wireless_gateway']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.sim_card_groups>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            typeof client.sim_card_groups
          >['actions']['remove_private_wireless_gateway']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<
          typeof client.sim_card_groups
        >['actions']['remove_private_wireless_gateway']['post']
      >[0]
      options?: Parameters<
        ReturnType<
          typeof client.sim_card_groups
        >['actions']['remove_private_wireless_gateway']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostSimCardGroupsIdActionsRemovePrivateWirelessGatewayMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .sim_card_groups(toValue(params))
        .actions.remove_private_wireless_gateway.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostSimCardGroupsIdActionsRemovePrivateWirelessGateway<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          typeof client.sim_card_groups
        >['actions']['remove_private_wireless_gateway']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.sim_card_groups>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  typeof client.sim_card_groups
                >['actions']['remove_private_wireless_gateway']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<
              ReturnType<
                typeof client.sim_card_groups
              >['actions']['remove_private_wireless_gateway']['post']
            >[0]
            options?: Parameters<
              ReturnType<
                typeof client.sim_card_groups
              >['actions']['remove_private_wireless_gateway']['post']
            >[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostSimCardGroupsIdActionsRemovePrivateWirelessGatewayMutationOptions<
    TError,
    TOnMutateResult
  >(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostSimCardGroupsIdActionsSetPrivateWirelessGatewayMutationKey() {
  return [
    'sim_card_groups',
    '/sim_card_groups/{id}/actions/set_private_wireless_gateway',
    'POST',
  ] as const
}

export function getPostSimCardGroupsIdActionsSetPrivateWirelessGatewayMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<typeof client.sim_card_groups>['actions']['set_private_wireless_gateway']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.sim_card_groups>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            typeof client.sim_card_groups
          >['actions']['set_private_wireless_gateway']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<typeof client.sim_card_groups>['actions']['set_private_wireless_gateway']['post']
      >[0]
      options?: Parameters<
        ReturnType<typeof client.sim_card_groups>['actions']['set_private_wireless_gateway']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostSimCardGroupsIdActionsSetPrivateWirelessGatewayMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .sim_card_groups(toValue(params))
        .actions.set_private_wireless_gateway.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostSimCardGroupsIdActionsSetPrivateWirelessGateway<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<typeof client.sim_card_groups>['actions']['set_private_wireless_gateway']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.sim_card_groups>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  typeof client.sim_card_groups
                >['actions']['set_private_wireless_gateway']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<
                typeof client.sim_card_groups
              >['actions']['set_private_wireless_gateway']['post']
            >[0]
            options?: Parameters<
              ReturnType<
                typeof client.sim_card_groups
              >['actions']['set_private_wireless_gateway']['post']
            >[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostSimCardGroupsIdActionsSetPrivateWirelessGatewayMutationOptions<
    TError,
    TOnMutateResult
  >(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostSimCardOrderPreviewMutationKey() {
  return ['sim_card_order_preview', '/sim_card_order_preview', 'POST'] as const
}

export function getPostSimCardOrderPreviewMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.sim_card_order_preview.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.sim_card_order_preview.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.sim_card_order_preview.post>[0]
      options?: Parameters<typeof client.sim_card_order_preview.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostSimCardOrderPreviewMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.sim_card_order_preview.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostSimCardOrderPreview<
  TError = Exclude<Awaited<ReturnType<typeof client.sim_card_order_preview.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.sim_card_order_preview.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.sim_card_order_preview.post>[0]
            options?: Parameters<typeof client.sim_card_order_preview.post>[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostSimCardOrderPreviewMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getSimCardOrdersQueryKey(
  options?: Parameters<typeof client.sim_card_orders.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['sim_card_orders', '/sim_card_orders', keyArgs] as const
}

export function getSimCardOrdersQueryOptions(
  options?: Parameters<typeof client.sim_card_orders.get>[0],
) {
  return {
    queryKey: getSimCardOrdersQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.sim_card_orders.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useSimCardOrders<
  TData = Extract<Awaited<ReturnType<typeof client.sim_card_orders.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.sim_card_orders.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.sim_card_orders.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.sim_card_orders.get>>, { error: null }>['data'],
          ReturnType<typeof getSimCardOrdersQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.sim_card_orders.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getSimCardOrdersQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.sim_card_orders.get({
          ...clientOptions,
          fetch: { ...clientOptions?.fetch, signal },
        })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPostSimCardOrdersMutationKey() {
  return ['sim_card_orders', '/sim_card_orders', 'POST'] as const
}

export function getPostSimCardOrdersMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.sim_card_orders.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.sim_card_orders.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.sim_card_orders.post>[0]
      options?: Parameters<typeof client.sim_card_orders.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostSimCardOrdersMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.sim_card_orders.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostSimCardOrders<
  TError = Exclude<Awaited<ReturnType<typeof client.sim_card_orders.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.sim_card_orders.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.sim_card_orders.post>[0]
            options?: Parameters<typeof client.sim_card_orders.post>[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostSimCardOrdersMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getSimCardOrdersIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.sim_card_orders>[0]>,
) {
  return ['sim_card_orders', '/sim_card_orders/{id}', toValue(params)] as const
}

export function getSimCardOrdersIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.sim_card_orders>[0]>,
  options?: Parameters<ReturnType<typeof client.sim_card_orders>['get']>[0],
) {
  return {
    queryKey: computed(() => getSimCardOrdersIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .sim_card_orders(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useSimCardOrdersId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.sim_card_orders>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.sim_card_orders>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.sim_card_orders>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.sim_card_orders>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.sim_card_orders>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getSimCardOrdersIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.sim_card_orders>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getSimCardOrdersIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .sim_card_orders(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getSimCardsQueryKey(options?: Parameters<typeof client.sim_cards.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['sim_cards', '/sim_cards', keyArgs] as const
}

export function getSimCardsQueryOptions(options?: Parameters<typeof client.sim_cards.get>[0]) {
  return {
    queryKey: getSimCardsQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.sim_cards.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useSimCards<
  TData = Extract<Awaited<ReturnType<typeof client.sim_cards.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.sim_cards.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.sim_cards.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.sim_cards.get>>, { error: null }>['data'],
          ReturnType<typeof getSimCardsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.sim_cards.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getSimCardsQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.sim_cards.get({
          ...clientOptions,
          fetch: { ...clientOptions?.fetch, signal },
        })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPostSimCardsActionsValidateRegistrationCodesMutationKey() {
  return ['sim_cards', '/sim_cards/actions/validate_registration_codes', 'POST'] as const
}

export function getPostSimCardsActionsValidateRegistrationCodesMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.sim_cards.actions.validate_registration_codes.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.sim_cards.actions.validate_registration_codes.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.sim_cards.actions.validate_registration_codes.post>[0]
      options?: Parameters<typeof client.sim_cards.actions.validate_registration_codes.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostSimCardsActionsValidateRegistrationCodesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.sim_cards.actions.validate_registration_codes.post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function usePostSimCardsActionsValidateRegistrationCodes<
  TError = Exclude<
    Awaited<ReturnType<typeof client.sim_cards.actions.validate_registration_codes.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.sim_cards.actions.validate_registration_codes.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.sim_cards.actions.validate_registration_codes.post>[0]
            options?: Parameters<
              typeof client.sim_cards.actions.validate_registration_codes.post
            >[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostSimCardsActionsValidateRegistrationCodesMutationOptions<
    TError,
    TOnMutateResult
  >()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getSimCardsIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.sim_cards>[0]>,
  options?: Parameters<ReturnType<typeof client.sim_cards>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['sim_cards', '/sim_cards/{id}', toValue(params), keyArgs] as const
}

export function getSimCardsIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.sim_cards>[0]>,
  options?: Parameters<ReturnType<typeof client.sim_cards>['get']>[0],
) {
  return {
    queryKey: computed(() => getSimCardsIdQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .sim_cards(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useSimCardsId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.sim_cards>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.sim_cards>['get']>>['error'], null>,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.sim_cards>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.sim_cards>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.sim_cards>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getSimCardsIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.sim_cards>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getSimCardsIdQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .sim_cards(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getDeleteSimCardsIdMutationKey() {
  return ['sim_cards', '/sim_cards/{id}', 'DELETE'] as const
}

export function getDeleteSimCardsIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.sim_cards>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.sim_cards>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.sim_cards>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.sim_cards>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.sim_cards>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteSimCardsIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.sim_cards(toValue(params)).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteSimCardsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.sim_cards>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.sim_cards>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.sim_cards>['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.sim_cards>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.sim_cards>['delete']>[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteSimCardsIdMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPatchSimCardsIdMutationKey() {
  return ['sim_cards', '/sim_cards/{id}', 'PATCH'] as const
}

export function getPatchSimCardsIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.sim_cards>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.sim_cards>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.sim_cards>['patch']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.sim_cards>['patch']>[0]
      options?: Parameters<ReturnType<typeof client.sim_cards>['patch']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchSimCardsIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.sim_cards(toValue(params)).patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchSimCardsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.sim_cards>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.sim_cards>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.sim_cards>['patch']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.sim_cards>['patch']>[0]
            options?: Parameters<ReturnType<typeof client.sim_cards>['patch']>[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPatchSimCardsIdMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostSimCardsIdActionsDisableMutationKey() {
  return ['sim_cards', '/sim_cards/{id}/actions/disable', 'POST'] as const
}

export function getPostSimCardsIdActionsDisableMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.sim_cards>['actions']['disable']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.sim_cards>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.sim_cards>['actions']['disable']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.sim_cards>['actions']['disable']['post']>[0]
      options?: Parameters<ReturnType<typeof client.sim_cards>['actions']['disable']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostSimCardsIdActionsDisableMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .sim_cards(toValue(params))
        .actions.disable.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostSimCardsIdActionsDisable<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.sim_cards>['actions']['disable']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.sim_cards>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.sim_cards>['actions']['disable']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.sim_cards>['actions']['disable']['post']>[0]
            options?: Parameters<
              ReturnType<typeof client.sim_cards>['actions']['disable']['post']
            >[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostSimCardsIdActionsDisableMutationOptions<TError, TOnMutateResult>(
    params,
  )
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostSimCardsIdActionsEnableMutationKey() {
  return ['sim_cards', '/sim_cards/{id}/actions/enable', 'POST'] as const
}

export function getPostSimCardsIdActionsEnableMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.sim_cards>['actions']['enable']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.sim_cards>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.sim_cards>['actions']['enable']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.sim_cards>['actions']['enable']['post']>[0]
      options?: Parameters<ReturnType<typeof client.sim_cards>['actions']['enable']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostSimCardsIdActionsEnableMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .sim_cards(toValue(params))
        .actions.enable.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostSimCardsIdActionsEnable<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.sim_cards>['actions']['enable']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.sim_cards>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.sim_cards>['actions']['enable']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.sim_cards>['actions']['enable']['post']>[0]
            options?: Parameters<
              ReturnType<typeof client.sim_cards>['actions']['enable']['post']
            >[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostSimCardsIdActionsEnableMutationOptions<TError, TOnMutateResult>(
    params,
  )
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostSimCardsIdActionsSetStandbyMutationKey() {
  return ['sim_cards', '/sim_cards/{id}/actions/set_standby', 'POST'] as const
}

export function getPostSimCardsIdActionsSetStandbyMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.sim_cards>['actions']['set_standby']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.sim_cards>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.sim_cards>['actions']['set_standby']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.sim_cards>['actions']['set_standby']['post']>[0]
      options?: Parameters<ReturnType<typeof client.sim_cards>['actions']['set_standby']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostSimCardsIdActionsSetStandbyMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .sim_cards(toValue(params))
        .actions.set_standby.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostSimCardsIdActionsSetStandby<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.sim_cards>['actions']['set_standby']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.sim_cards>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.sim_cards>['actions']['set_standby']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<
              ReturnType<typeof client.sim_cards>['actions']['set_standby']['post']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.sim_cards>['actions']['set_standby']['post']
            >[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostSimCardsIdActionsSetStandbyMutationOptions<
    TError,
    TOnMutateResult
  >(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getSimCardsSimCardIdNetworkPreferencesQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.sim_cards>[0]>,
  options?: Parameters<ReturnType<typeof client.sim_cards>['network_preferences']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'sim_cards',
    '/sim_cards/{sim_card_id}/network_preferences',
    toValue(params),
    keyArgs,
  ] as const
}

export function getSimCardsSimCardIdNetworkPreferencesQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.sim_cards>[0]>,
  options?: Parameters<ReturnType<typeof client.sim_cards>['network_preferences']['get']>[0],
) {
  return {
    queryKey: computed(() => getSimCardsSimCardIdNetworkPreferencesQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .sim_cards(toValue(params))
        .network_preferences.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useSimCardsSimCardIdNetworkPreferences<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.sim_cards>['network_preferences']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.sim_cards>['network_preferences']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.sim_cards>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.sim_cards>['network_preferences']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.sim_cards>['network_preferences']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getSimCardsSimCardIdNetworkPreferencesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.sim_cards>['network_preferences']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getSimCardsSimCardIdNetworkPreferencesQueryKey(params, clientOptions),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .sim_cards(toValue(params))
          .network_preferences.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPutSimCardsSimCardIdNetworkPreferencesMutationKey() {
  return ['sim_cards', '/sim_cards/{sim_card_id}/network_preferences', 'PUT'] as const
}

export function getPutSimCardsSimCardIdNetworkPreferencesMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.sim_cards>['network_preferences']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.sim_cards>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.sim_cards>['network_preferences']['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.sim_cards>['network_preferences']['put']>[0]
      options?: Parameters<ReturnType<typeof client.sim_cards>['network_preferences']['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutSimCardsSimCardIdNetworkPreferencesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .sim_cards(toValue(params))
        .network_preferences.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutSimCardsSimCardIdNetworkPreferences<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.sim_cards>['network_preferences']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.sim_cards>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.sim_cards>['network_preferences']['put']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.sim_cards>['network_preferences']['put']>[0]
            options?: Parameters<
              ReturnType<typeof client.sim_cards>['network_preferences']['put']
            >[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutSimCardsSimCardIdNetworkPreferencesMutationOptions<
    TError,
    TOnMutateResult
  >(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDeleteSimCardsSimCardIdNetworkPreferencesMutationKey() {
  return ['sim_cards', '/sim_cards/{sim_card_id}/network_preferences', 'DELETE'] as const
}

export function getDeleteSimCardsSimCardIdNetworkPreferencesMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.sim_cards>['network_preferences']['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.sim_cards>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.sim_cards>['network_preferences']['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.sim_cards>['network_preferences']['delete']>[0]
      options?: Parameters<ReturnType<typeof client.sim_cards>['network_preferences']['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteSimCardsSimCardIdNetworkPreferencesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .sim_cards(toValue(params))
        .network_preferences.delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteSimCardsSimCardIdNetworkPreferences<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.sim_cards>['network_preferences']['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.sim_cards>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.sim_cards>['network_preferences']['delete']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<
              ReturnType<typeof client.sim_cards>['network_preferences']['delete']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.sim_cards>['network_preferences']['delete']
            >[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteSimCardsSimCardIdNetworkPreferencesMutationOptions<
    TError,
    TOnMutateResult
  >(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getSimCardsSimCardIdPublicIpQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.sim_cards>[0]>,
) {
  return ['sim_cards', '/sim_cards/{sim_card_id}/public_ip', toValue(params)] as const
}

export function getSimCardsSimCardIdPublicIpQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.sim_cards>[0]>,
  options?: Parameters<ReturnType<typeof client.sim_cards>['public_ip']['get']>[0],
) {
  return {
    queryKey: computed(() => getSimCardsSimCardIdPublicIpQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .sim_cards(toValue(params))
        .public_ip.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useSimCardsSimCardIdPublicIp<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.sim_cards>['public_ip']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.sim_cards>['public_ip']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.sim_cards>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.sim_cards>['public_ip']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.sim_cards>['public_ip']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getSimCardsSimCardIdPublicIpQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.sim_cards>['public_ip']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getSimCardsSimCardIdPublicIpQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .sim_cards(toValue(params))
          .public_ip.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPostSimCardsSimCardIdPublicIpMutationKey() {
  return ['sim_cards', '/sim_cards/{sim_card_id}/public_ip', 'POST'] as const
}

export function getPostSimCardsSimCardIdPublicIpMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.sim_cards>['public_ip']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.sim_cards>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.sim_cards>['public_ip']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.sim_cards>['public_ip']['post']>[0]
      options?: Parameters<ReturnType<typeof client.sim_cards>['public_ip']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostSimCardsSimCardIdPublicIpMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.sim_cards(toValue(params)).public_ip.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostSimCardsSimCardIdPublicIp<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.sim_cards>['public_ip']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.sim_cards>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.sim_cards>['public_ip']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.sim_cards>['public_ip']['post']>[0]
            options?: Parameters<ReturnType<typeof client.sim_cards>['public_ip']['post']>[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostSimCardsSimCardIdPublicIpMutationOptions<TError, TOnMutateResult>(
    params,
  )
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDeleteSimCardsSimCardIdPublicIpMutationKey() {
  return ['sim_cards', '/sim_cards/{sim_card_id}/public_ip', 'DELETE'] as const
}

export function getDeleteSimCardsSimCardIdPublicIpMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.sim_cards>['public_ip']['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.sim_cards>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.sim_cards>['public_ip']['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.sim_cards>['public_ip']['delete']>[0]
      options?: Parameters<ReturnType<typeof client.sim_cards>['public_ip']['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteSimCardsSimCardIdPublicIpMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .sim_cards(toValue(params))
        .public_ip.delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteSimCardsSimCardIdPublicIp<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.sim_cards>['public_ip']['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.sim_cards>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.sim_cards>['public_ip']['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.sim_cards>['public_ip']['delete']>[0]
            options?: Parameters<ReturnType<typeof client.sim_cards>['public_ip']['delete']>[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteSimCardsSimCardIdPublicIpMutationOptions<
    TError,
    TOnMutateResult
  >(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getSimCardsSimCardIdWirelessConnectivityLogsQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.sim_cards>[0]>,
  options?: Parameters<ReturnType<typeof client.sim_cards>['wireless_connectivity_logs']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'sim_cards',
    '/sim_cards/{sim_card_id}/wireless_connectivity_logs',
    toValue(params),
    keyArgs,
  ] as const
}

export function getSimCardsSimCardIdWirelessConnectivityLogsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.sim_cards>[0]>,
  options?: Parameters<ReturnType<typeof client.sim_cards>['wireless_connectivity_logs']['get']>[0],
) {
  return {
    queryKey: computed(() => getSimCardsSimCardIdWirelessConnectivityLogsQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .sim_cards(toValue(params))
        .wireless_connectivity_logs.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useSimCardsSimCardIdWirelessConnectivityLogs<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.sim_cards>['wireless_connectivity_logs']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.sim_cards>['wireless_connectivity_logs']['get']>
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.sim_cards>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.sim_cards>['wireless_connectivity_logs']['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.sim_cards>['wireless_connectivity_logs']['get']>
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getSimCardsSimCardIdWirelessConnectivityLogsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<typeof client.sim_cards>['wireless_connectivity_logs']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getSimCardsSimCardIdWirelessConnectivityLogsQueryKey(params, clientOptions),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .sim_cards(toValue(params))
          .wireless_connectivity_logs.get({
            ...clientOptions,
            fetch: { ...clientOptions?.fetch, signal },
          })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getSubNumberOrdersQueryKey(
  options?: Parameters<typeof client.sub_number_orders.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['sub_number_orders', '/sub_number_orders', keyArgs] as const
}

export function getSubNumberOrdersQueryOptions(
  options?: Parameters<typeof client.sub_number_orders.get>[0],
) {
  return {
    queryKey: getSubNumberOrdersQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.sub_number_orders.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useSubNumberOrders<
  TData = Extract<
    Awaited<ReturnType<typeof client.sub_number_orders.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.sub_number_orders.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.sub_number_orders.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.sub_number_orders.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getSubNumberOrdersQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.sub_number_orders.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getSubNumberOrdersQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.sub_number_orders.get({
          ...clientOptions,
          fetch: { ...clientOptions?.fetch, signal },
        })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getSubNumberOrdersSubNumberOrderIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.sub_number_orders>[0]>,
  options?: Parameters<ReturnType<typeof client.sub_number_orders>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'sub_number_orders',
    '/sub_number_orders/{sub_number_order_id}',
    toValue(params),
    keyArgs,
  ] as const
}

export function getSubNumberOrdersSubNumberOrderIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.sub_number_orders>[0]>,
  options?: Parameters<ReturnType<typeof client.sub_number_orders>['get']>[0],
) {
  return {
    queryKey: computed(() => getSubNumberOrdersSubNumberOrderIdQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .sub_number_orders(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useSubNumberOrdersSubNumberOrderId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.sub_number_orders>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.sub_number_orders>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.sub_number_orders>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.sub_number_orders>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.sub_number_orders>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getSubNumberOrdersSubNumberOrderIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.sub_number_orders>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getSubNumberOrdersSubNumberOrderIdQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .sub_number_orders(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPatchSubNumberOrdersSubNumberOrderIdMutationKey() {
  return ['sub_number_orders', '/sub_number_orders/{sub_number_order_id}', 'PATCH'] as const
}

export function getPatchSubNumberOrdersSubNumberOrderIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.sub_number_orders>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.sub_number_orders>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.sub_number_orders>['patch']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.sub_number_orders>['patch']>[0]
      options?: Parameters<ReturnType<typeof client.sub_number_orders>['patch']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchSubNumberOrdersSubNumberOrderIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.sub_number_orders(toValue(params)).patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchSubNumberOrdersSubNumberOrderId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.sub_number_orders>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.sub_number_orders>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.sub_number_orders>['patch']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.sub_number_orders>['patch']>[0]
            options?: Parameters<ReturnType<typeof client.sub_number_orders>['patch']>[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPatchSubNumberOrdersSubNumberOrderIdMutationOptions<
    TError,
    TOnMutateResult
  >(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getTelephonyCredentialsQueryKey(
  options?: Parameters<typeof client.telephony_credentials.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['telephony_credentials', '/telephony_credentials', keyArgs] as const
}

export function getTelephonyCredentialsQueryOptions(
  options?: Parameters<typeof client.telephony_credentials.get>[0],
) {
  return {
    queryKey: getTelephonyCredentialsQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.telephony_credentials.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useTelephonyCredentials<
  TData = Extract<
    Awaited<ReturnType<typeof client.telephony_credentials.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.telephony_credentials.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.telephony_credentials.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.telephony_credentials.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getTelephonyCredentialsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.telephony_credentials.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getTelephonyCredentialsQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.telephony_credentials.get({
          ...clientOptions,
          fetch: { ...clientOptions?.fetch, signal },
        })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPostTelephonyCredentialsMutationKey() {
  return ['telephony_credentials', '/telephony_credentials', 'POST'] as const
}

export function getPostTelephonyCredentialsMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.telephony_credentials.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.telephony_credentials.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.telephony_credentials.post>[0]
      options?: Parameters<typeof client.telephony_credentials.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostTelephonyCredentialsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.telephony_credentials.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostTelephonyCredentials<
  TError = Exclude<Awaited<ReturnType<typeof client.telephony_credentials.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.telephony_credentials.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.telephony_credentials.post>[0]
            options?: Parameters<typeof client.telephony_credentials.post>[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostTelephonyCredentialsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getTelephonyCredentialsTagsQueryKey(
  options?: Parameters<typeof client.telephony_credentials.tags.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['telephony_credentials', '/telephony_credentials/tags', keyArgs] as const
}

export function getTelephonyCredentialsTagsQueryOptions(
  options?: Parameters<typeof client.telephony_credentials.tags.get>[0],
) {
  return {
    queryKey: getTelephonyCredentialsTagsQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.telephony_credentials.tags.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useTelephonyCredentialsTags<
  TData = Extract<
    Awaited<ReturnType<typeof client.telephony_credentials.tags.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.telephony_credentials.tags.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.telephony_credentials.tags.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.telephony_credentials.tags.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getTelephonyCredentialsTagsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.telephony_credentials.tags.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getTelephonyCredentialsTagsQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.telephony_credentials.tags.get({
          ...clientOptions,
          fetch: { ...clientOptions?.fetch, signal },
        })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getTelephonyCredentialsIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.telephony_credentials>[0]>,
) {
  return ['telephony_credentials', '/telephony_credentials/{id}', toValue(params)] as const
}

export function getTelephonyCredentialsIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.telephony_credentials>[0]>,
  options?: Parameters<ReturnType<typeof client.telephony_credentials>['get']>[0],
) {
  return {
    queryKey: computed(() => getTelephonyCredentialsIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .telephony_credentials(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useTelephonyCredentialsId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.telephony_credentials>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.telephony_credentials>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.telephony_credentials>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.telephony_credentials>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.telephony_credentials>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getTelephonyCredentialsIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.telephony_credentials>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getTelephonyCredentialsIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .telephony_credentials(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getDeleteTelephonyCredentialsIdMutationKey() {
  return ['telephony_credentials', '/telephony_credentials/{id}', 'DELETE'] as const
}

export function getDeleteTelephonyCredentialsIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.telephony_credentials>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.telephony_credentials>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.telephony_credentials>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.telephony_credentials>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.telephony_credentials>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteTelephonyCredentialsIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .telephony_credentials(toValue(params))
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteTelephonyCredentialsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.telephony_credentials>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.telephony_credentials>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.telephony_credentials>['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.telephony_credentials>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.telephony_credentials>['delete']>[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteTelephonyCredentialsIdMutationOptions<TError, TOnMutateResult>(
    params,
  )
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPatchTelephonyCredentialsIdMutationKey() {
  return ['telephony_credentials', '/telephony_credentials/{id}', 'PATCH'] as const
}

export function getPatchTelephonyCredentialsIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.telephony_credentials>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.telephony_credentials>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.telephony_credentials>['patch']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.telephony_credentials>['patch']>[0]
      options?: Parameters<ReturnType<typeof client.telephony_credentials>['patch']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchTelephonyCredentialsIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .telephony_credentials(toValue(params))
        .patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchTelephonyCredentialsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.telephony_credentials>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.telephony_credentials>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.telephony_credentials>['patch']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.telephony_credentials>['patch']>[0]
            options?: Parameters<ReturnType<typeof client.telephony_credentials>['patch']>[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPatchTelephonyCredentialsIdMutationOptions<TError, TOnMutateResult>(
    params,
  )
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostTelephonyCredentialsIdActionsActionMutationKey() {
  return ['telephony_credentials', '/telephony_credentials/{id}/actions/{action}', 'POST'] as const
}

export function getPostTelephonyCredentialsIdActionsActionMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.telephony_credentials>['actions']>['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.telephony_credentials>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.telephony_credentials>['actions']>[0]
  >,
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client.telephony_credentials>['actions']>['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<ReturnType<typeof client.telephony_credentials>['actions']>['post']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.telephony_credentials>['actions']>['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostTelephonyCredentialsIdActionsActionMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .telephony_credentials(toValue(params))
        .actions(toValue(params2))
        .post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostTelephonyCredentialsIdActionsAction<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.telephony_credentials>['actions']>['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.telephony_credentials>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.telephony_credentials>['actions']>[0]
  >,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client.telephony_credentials>['actions']>['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<
              ReturnType<ReturnType<typeof client.telephony_credentials>['actions']>['post']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.telephony_credentials>['actions']>['post']
            >[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostTelephonyCredentialsIdActionsActionMutationOptions<
    TError,
    TOnMutateResult
  >(params, params2)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostTelephonyCredentialsIdTokenMutationKey() {
  return ['telephony_credentials', '/telephony_credentials/{id}/token', 'POST'] as const
}

export function getPostTelephonyCredentialsIdTokenMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.telephony_credentials>['token']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.telephony_credentials>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.telephony_credentials>['token']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.telephony_credentials>['token']['post']>[0]
      options?: Parameters<ReturnType<typeof client.telephony_credentials>['token']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostTelephonyCredentialsIdTokenMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .telephony_credentials(toValue(params))
        .token.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostTelephonyCredentialsIdToken<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.telephony_credentials>['token']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.telephony_credentials>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.telephony_credentials>['token']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.telephony_credentials>['token']['post']>[0]
            options?: Parameters<
              ReturnType<typeof client.telephony_credentials>['token']['post']
            >[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostTelephonyCredentialsIdTokenMutationOptions<
    TError,
    TOnMutateResult
  >(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getTexmlApplicationsQueryKey(
  options?: Parameters<typeof client.texml_applications.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['texml_applications', '/texml_applications', keyArgs] as const
}

export function getTexmlApplicationsQueryOptions(
  options?: Parameters<typeof client.texml_applications.get>[0],
) {
  return {
    queryKey: getTexmlApplicationsQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.texml_applications.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useTexmlApplications<
  TData = Extract<
    Awaited<ReturnType<typeof client.texml_applications.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.texml_applications.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.texml_applications.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.texml_applications.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getTexmlApplicationsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.texml_applications.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getTexmlApplicationsQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.texml_applications.get({
          ...clientOptions,
          fetch: { ...clientOptions?.fetch, signal },
        })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPostTexmlApplicationsMutationKey() {
  return ['texml_applications', '/texml_applications', 'POST'] as const
}

export function getPostTexmlApplicationsMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.texml_applications.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.texml_applications.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.texml_applications.post>[0]
      options?: Parameters<typeof client.texml_applications.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostTexmlApplicationsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.texml_applications.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostTexmlApplications<
  TError = Exclude<Awaited<ReturnType<typeof client.texml_applications.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.texml_applications.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.texml_applications.post>[0]
            options?: Parameters<typeof client.texml_applications.post>[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostTexmlApplicationsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getTexmlApplicationsIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.texml_applications>[0]>,
) {
  return ['texml_applications', '/texml_applications/{id}', toValue(params)] as const
}

export function getTexmlApplicationsIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.texml_applications>[0]>,
  options?: Parameters<ReturnType<typeof client.texml_applications>['get']>[0],
) {
  return {
    queryKey: computed(() => getTexmlApplicationsIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .texml_applications(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useTexmlApplicationsId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.texml_applications>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.texml_applications>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.texml_applications>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.texml_applications>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.texml_applications>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getTexmlApplicationsIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.texml_applications>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getTexmlApplicationsIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .texml_applications(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getDeleteTexmlApplicationsIdMutationKey() {
  return ['texml_applications', '/texml_applications/{id}', 'DELETE'] as const
}

export function getDeleteTexmlApplicationsIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.texml_applications>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.texml_applications>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.texml_applications>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.texml_applications>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.texml_applications>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteTexmlApplicationsIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.texml_applications(toValue(params)).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteTexmlApplicationsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.texml_applications>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.texml_applications>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.texml_applications>['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.texml_applications>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.texml_applications>['delete']>[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteTexmlApplicationsIdMutationOptions<TError, TOnMutateResult>(
    params,
  )
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPatchTexmlApplicationsIdMutationKey() {
  return ['texml_applications', '/texml_applications/{id}', 'PATCH'] as const
}

export function getPatchTexmlApplicationsIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.texml_applications>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.texml_applications>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.texml_applications>['patch']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.texml_applications>['patch']>[0]
      options?: Parameters<ReturnType<typeof client.texml_applications>['patch']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchTexmlApplicationsIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.texml_applications(toValue(params)).patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchTexmlApplicationsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.texml_applications>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.texml_applications>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.texml_applications>['patch']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.texml_applications>['patch']>[0]
            options?: Parameters<ReturnType<typeof client.texml_applications>['patch']>[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPatchTexmlApplicationsIdMutationOptions<TError, TOnMutateResult>(
    params,
  )
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getVerificationsByPhoneNumberPhoneNumberQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.verifications.by_phone_number>[0]>,
) {
  return [
    'verifications',
    '/verifications/by_phone_number/{phone_number}',
    toValue(params),
  ] as const
}

export function getVerificationsByPhoneNumberPhoneNumberQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.verifications.by_phone_number>[0]>,
  options?: Parameters<ReturnType<typeof client.verifications.by_phone_number>['get']>[0],
) {
  return {
    queryKey: computed(() => getVerificationsByPhoneNumberPhoneNumberQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.verifications
        .by_phone_number(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useVerificationsByPhoneNumberPhoneNumber<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.verifications.by_phone_number>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.verifications.by_phone_number>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.verifications.by_phone_number>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.verifications.by_phone_number>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.verifications.by_phone_number>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getVerificationsByPhoneNumberPhoneNumberQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.verifications.by_phone_number>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getVerificationsByPhoneNumberPhoneNumberQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.verifications
          .by_phone_number(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPostVerificationsByPhoneNumberPhoneNumberActionsVerifyMutationKey() {
  return [
    'verifications',
    '/verifications/by_phone_number/{phone_number}/actions/verify',
    'POST',
  ] as const
}

export function getPostVerificationsByPhoneNumberPhoneNumberActionsVerifyMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<typeof client.verifications.by_phone_number>['actions']['verify']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.verifications.by_phone_number>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<typeof client.verifications.by_phone_number>['actions']['verify']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<typeof client.verifications.by_phone_number>['actions']['verify']['post']
      >[0]
      options?: Parameters<
        ReturnType<typeof client.verifications.by_phone_number>['actions']['verify']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostVerificationsByPhoneNumberPhoneNumberActionsVerifyMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.verifications
        .by_phone_number(toValue(params))
        .actions.verify.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostVerificationsByPhoneNumberPhoneNumberActionsVerify<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<typeof client.verifications.by_phone_number>['actions']['verify']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.verifications.by_phone_number>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<typeof client.verifications.by_phone_number>['actions']['verify']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<typeof client.verifications.by_phone_number>['actions']['verify']['post']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.verifications.by_phone_number>['actions']['verify']['post']
            >[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostVerificationsByPhoneNumberPhoneNumberActionsVerifyMutationOptions<
    TError,
    TOnMutateResult
  >(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostVerificationsCallMutationKey() {
  return ['verifications', '/verifications/call', 'POST'] as const
}

export function getPostVerificationsCallMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.verifications.call.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.verifications.call.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.verifications.call.post>[0]
      options?: Parameters<typeof client.verifications.call.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostVerificationsCallMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.verifications.call.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostVerificationsCall<
  TError = Exclude<Awaited<ReturnType<typeof client.verifications.call.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.verifications.call.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.verifications.call.post>[0]
            options?: Parameters<typeof client.verifications.call.post>[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostVerificationsCallMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostVerificationsFlashcallMutationKey() {
  return ['verifications', '/verifications/flashcall', 'POST'] as const
}

export function getPostVerificationsFlashcallMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.verifications.flashcall.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.verifications.flashcall.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.verifications.flashcall.post>[0]
      options?: Parameters<typeof client.verifications.flashcall.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostVerificationsFlashcallMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.verifications.flashcall.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostVerificationsFlashcall<
  TError = Exclude<Awaited<ReturnType<typeof client.verifications.flashcall.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.verifications.flashcall.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.verifications.flashcall.post>[0]
            options?: Parameters<typeof client.verifications.flashcall.post>[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostVerificationsFlashcallMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostVerificationsPsd2MutationKey() {
  return ['verifications', '/verifications/psd2', 'POST'] as const
}

export function getPostVerificationsPsd2MutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.verifications.psd2.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.verifications.psd2.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.verifications.psd2.post>[0]
      options?: Parameters<typeof client.verifications.psd2.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostVerificationsPsd2MutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.verifications.psd2.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostVerificationsPsd2<
  TError = Exclude<Awaited<ReturnType<typeof client.verifications.psd2.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.verifications.psd2.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.verifications.psd2.post>[0]
            options?: Parameters<typeof client.verifications.psd2.post>[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostVerificationsPsd2MutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostVerificationsSmsMutationKey() {
  return ['verifications', '/verifications/sms', 'POST'] as const
}

export function getPostVerificationsSmsMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.verifications.sms.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.verifications.sms.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.verifications.sms.post>[0]
      options?: Parameters<typeof client.verifications.sms.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostVerificationsSmsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.verifications.sms.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostVerificationsSms<
  TError = Exclude<Awaited<ReturnType<typeof client.verifications.sms.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.verifications.sms.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.verifications.sms.post>[0]
            options?: Parameters<typeof client.verifications.sms.post>[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostVerificationsSmsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostVerificationsWhatsappMutationKey() {
  return ['verifications', '/verifications/whatsapp', 'POST'] as const
}

export function getPostVerificationsWhatsappMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.verifications.whatsapp.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.verifications.whatsapp.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.verifications.whatsapp.post>[0]
      options?: Parameters<typeof client.verifications.whatsapp.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostVerificationsWhatsappMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.verifications.whatsapp.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostVerificationsWhatsapp<
  TError = Exclude<Awaited<ReturnType<typeof client.verifications.whatsapp.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.verifications.whatsapp.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.verifications.whatsapp.post>[0]
            options?: Parameters<typeof client.verifications.whatsapp.post>[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostVerificationsWhatsappMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getVerificationsVerificationIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.verifications>[0]>,
) {
  return ['verifications', '/verifications/{verification_id}', toValue(params)] as const
}

export function getVerificationsVerificationIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.verifications>[0]>,
  options?: Parameters<ReturnType<typeof client.verifications>['get']>[0],
) {
  return {
    queryKey: computed(() => getVerificationsVerificationIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .verifications(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useVerificationsVerificationId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.verifications>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.verifications>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.verifications>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.verifications>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.verifications>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getVerificationsVerificationIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.verifications>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getVerificationsVerificationIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .verifications(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getVerifyProfilesQueryKey(
  options?: Parameters<typeof client.verify_profiles.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['verify_profiles', '/verify_profiles', keyArgs] as const
}

export function getVerifyProfilesQueryOptions(
  options?: Parameters<typeof client.verify_profiles.get>[0],
) {
  return {
    queryKey: getVerifyProfilesQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.verify_profiles.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useVerifyProfiles<
  TData = Extract<Awaited<ReturnType<typeof client.verify_profiles.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.verify_profiles.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.verify_profiles.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.verify_profiles.get>>, { error: null }>['data'],
          ReturnType<typeof getVerifyProfilesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.verify_profiles.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getVerifyProfilesQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.verify_profiles.get({
          ...clientOptions,
          fetch: { ...clientOptions?.fetch, signal },
        })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPostVerifyProfilesMutationKey() {
  return ['verify_profiles', '/verify_profiles', 'POST'] as const
}

export function getPostVerifyProfilesMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.verify_profiles.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.verify_profiles.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.verify_profiles.post>[0]
      options?: Parameters<typeof client.verify_profiles.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostVerifyProfilesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.verify_profiles.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostVerifyProfiles<
  TError = Exclude<Awaited<ReturnType<typeof client.verify_profiles.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.verify_profiles.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.verify_profiles.post>[0]
            options?: Parameters<typeof client.verify_profiles.post>[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostVerifyProfilesMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getVerifyProfilesVerifyProfileIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.verify_profiles>[0]>,
) {
  return ['verify_profiles', '/verify_profiles/{verify_profile_id}', toValue(params)] as const
}

export function getVerifyProfilesVerifyProfileIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.verify_profiles>[0]>,
  options?: Parameters<ReturnType<typeof client.verify_profiles>['get']>[0],
) {
  return {
    queryKey: computed(() => getVerifyProfilesVerifyProfileIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .verify_profiles(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useVerifyProfilesVerifyProfileId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.verify_profiles>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.verify_profiles>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.verify_profiles>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.verify_profiles>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.verify_profiles>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getVerifyProfilesVerifyProfileIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.verify_profiles>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getVerifyProfilesVerifyProfileIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .verify_profiles(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getDeleteVerifyProfilesVerifyProfileIdMutationKey() {
  return ['verify_profiles', '/verify_profiles/{verify_profile_id}', 'DELETE'] as const
}

export function getDeleteVerifyProfilesVerifyProfileIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.verify_profiles>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.verify_profiles>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.verify_profiles>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.verify_profiles>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.verify_profiles>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteVerifyProfilesVerifyProfileIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.verify_profiles(toValue(params)).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteVerifyProfilesVerifyProfileId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.verify_profiles>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.verify_profiles>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.verify_profiles>['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.verify_profiles>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.verify_profiles>['delete']>[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteVerifyProfilesVerifyProfileIdMutationOptions<
    TError,
    TOnMutateResult
  >(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPatchVerifyProfilesVerifyProfileIdMutationKey() {
  return ['verify_profiles', '/verify_profiles/{verify_profile_id}', 'PATCH'] as const
}

export function getPatchVerifyProfilesVerifyProfileIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.verify_profiles>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.verify_profiles>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.verify_profiles>['patch']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.verify_profiles>['patch']>[0]
      options?: Parameters<ReturnType<typeof client.verify_profiles>['patch']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchVerifyProfilesVerifyProfileIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.verify_profiles(toValue(params)).patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchVerifyProfilesVerifyProfileId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.verify_profiles>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.verify_profiles>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.verify_profiles>['patch']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.verify_profiles>['patch']>[0]
            options?: Parameters<ReturnType<typeof client.verify_profiles>['patch']>[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPatchVerifyProfilesVerifyProfileIdMutationOptions<
    TError,
    TOnMutateResult
  >(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getWebhookDeliveriesQueryKey(
  options?: Parameters<typeof client.webhook_deliveries.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['webhook_deliveries', '/webhook_deliveries', keyArgs] as const
}

export function getWebhookDeliveriesQueryOptions(
  options?: Parameters<typeof client.webhook_deliveries.get>[0],
) {
  return {
    queryKey: getWebhookDeliveriesQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.webhook_deliveries.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useWebhookDeliveries<
  TData = Extract<
    Awaited<ReturnType<typeof client.webhook_deliveries.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.webhook_deliveries.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.webhook_deliveries.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.webhook_deliveries.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getWebhookDeliveriesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.webhook_deliveries.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getWebhookDeliveriesQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.webhook_deliveries.get({
          ...clientOptions,
          fetch: { ...clientOptions?.fetch, signal },
        })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getWebhookDeliveriesIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.webhook_deliveries>[0]>,
) {
  return ['webhook_deliveries', '/webhook_deliveries/{id}', toValue(params)] as const
}

export function getWebhookDeliveriesIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.webhook_deliveries>[0]>,
  options?: Parameters<ReturnType<typeof client.webhook_deliveries>['get']>[0],
) {
  return {
    queryKey: computed(() => getWebhookDeliveriesIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .webhook_deliveries(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useWebhookDeliveriesId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.webhook_deliveries>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.webhook_deliveries>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.webhook_deliveries>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.webhook_deliveries>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.webhook_deliveries>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getWebhookDeliveriesIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.webhook_deliveries>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getWebhookDeliveriesIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .webhook_deliveries(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPostWhatsappContactsMutationKey() {
  return ['whatsapp_contacts', '/whatsapp_contacts', 'POST'] as const
}

export function getPostWhatsappContactsMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.whatsapp_contacts.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.whatsapp_contacts.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.whatsapp_contacts.post>[0]
      options?: Parameters<typeof client.whatsapp_contacts.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostWhatsappContactsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.whatsapp_contacts.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostWhatsappContacts<
  TError = Exclude<Awaited<ReturnType<typeof client.whatsapp_contacts.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.whatsapp_contacts.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.whatsapp_contacts.post>[0]
            options?: Parameters<typeof client.whatsapp_contacts.post>[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostWhatsappContactsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getWhatsappDetailRecordReportsQueryKey(
  options?: Parameters<typeof client.whatsapp_detail_record_reports.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['whatsapp_detail_record_reports', '/whatsapp_detail_record_reports', keyArgs] as const
}

export function getWhatsappDetailRecordReportsQueryOptions(
  options?: Parameters<typeof client.whatsapp_detail_record_reports.get>[0],
) {
  return {
    queryKey: getWhatsappDetailRecordReportsQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.whatsapp_detail_record_reports.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useWhatsappDetailRecordReports<
  TData = Extract<
    Awaited<ReturnType<typeof client.whatsapp_detail_record_reports.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.whatsapp_detail_record_reports.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.whatsapp_detail_record_reports.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.whatsapp_detail_record_reports.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getWhatsappDetailRecordReportsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.whatsapp_detail_record_reports.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getWhatsappDetailRecordReportsQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.whatsapp_detail_record_reports.get({
          ...clientOptions,
          fetch: { ...clientOptions?.fetch, signal },
        })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPostWhatsappDetailRecordReportsMutationKey() {
  return ['whatsapp_detail_record_reports', '/whatsapp_detail_record_reports', 'POST'] as const
}

export function getPostWhatsappDetailRecordReportsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.whatsapp_detail_record_reports.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.whatsapp_detail_record_reports.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.whatsapp_detail_record_reports.post>[0]
      options?: Parameters<typeof client.whatsapp_detail_record_reports.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostWhatsappDetailRecordReportsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.whatsapp_detail_record_reports.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostWhatsappDetailRecordReports<
  TError = Exclude<
    Awaited<ReturnType<typeof client.whatsapp_detail_record_reports.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.whatsapp_detail_record_reports.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.whatsapp_detail_record_reports.post>[0]
            options?: Parameters<typeof client.whatsapp_detail_record_reports.post>[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostWhatsappDetailRecordReportsMutationOptions<
    TError,
    TOnMutateResult
  >()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getWhatsappDetailRecordReportsIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.whatsapp_detail_record_reports>[0]>,
) {
  return [
    'whatsapp_detail_record_reports',
    '/whatsapp_detail_record_reports/{id}',
    toValue(params),
  ] as const
}

export function getWhatsappDetailRecordReportsIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.whatsapp_detail_record_reports>[0]>,
  options?: Parameters<ReturnType<typeof client.whatsapp_detail_record_reports>['get']>[0],
) {
  return {
    queryKey: computed(() => getWhatsappDetailRecordReportsIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .whatsapp_detail_record_reports(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useWhatsappDetailRecordReportsId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.whatsapp_detail_record_reports>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.whatsapp_detail_record_reports>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.whatsapp_detail_record_reports>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.whatsapp_detail_record_reports>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.whatsapp_detail_record_reports>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getWhatsappDetailRecordReportsIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.whatsapp_detail_record_reports>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getWhatsappDetailRecordReportsIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .whatsapp_detail_record_reports(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getDeleteWhatsappDetailRecordReportsIdMutationKey() {
  return [
    'whatsapp_detail_record_reports',
    '/whatsapp_detail_record_reports/{id}',
    'DELETE',
  ] as const
}

export function getDeleteWhatsappDetailRecordReportsIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.whatsapp_detail_record_reports>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.whatsapp_detail_record_reports>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.whatsapp_detail_record_reports>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.whatsapp_detail_record_reports>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.whatsapp_detail_record_reports>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteWhatsappDetailRecordReportsIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .whatsapp_detail_record_reports(toValue(params))
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteWhatsappDetailRecordReportsId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.whatsapp_detail_record_reports>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.whatsapp_detail_record_reports>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.whatsapp_detail_record_reports>['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.whatsapp_detail_record_reports>['delete']>[0]
            options?: Parameters<
              ReturnType<typeof client.whatsapp_detail_record_reports>['delete']
            >[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteWhatsappDetailRecordReportsIdMutationOptions<
    TError,
    TOnMutateResult
  >(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostWhatsappMediaMutationKey() {
  return ['whatsapp_media', '/whatsapp_media', 'POST'] as const
}

export function getPostWhatsappMediaMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.whatsapp_media.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.whatsapp_media.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.whatsapp_media.post>[0]
      options?: Parameters<typeof client.whatsapp_media.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostWhatsappMediaMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.whatsapp_media.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostWhatsappMedia<
  TError = Exclude<Awaited<ReturnType<typeof client.whatsapp_media.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.whatsapp_media.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.whatsapp_media.post>[0]
            options?: Parameters<typeof client.whatsapp_media.post>[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostWhatsappMediaMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getWhatsappMediaWhatsappUserIdMediaIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.whatsapp_media>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.whatsapp_media>>[0]>,
) {
  return [
    'whatsapp_media',
    '/whatsapp_media/{whatsapp_user_id}/{media_id}',
    toValue(params),
    toValue(params2),
  ] as const
}

export function getWhatsappMediaWhatsappUserIdMediaIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.whatsapp_media>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.whatsapp_media>>[0]>,
  options?: Parameters<ReturnType<ReturnType<typeof client.whatsapp_media>>['get']>[0],
) {
  return {
    queryKey: computed(() => getWhatsappMediaWhatsappUserIdMediaIdQueryKey(params, params2)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .whatsapp_media(toValue(params))(toValue(params2))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useWhatsappMediaWhatsappUserIdMediaId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.whatsapp_media>>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.whatsapp_media>>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.whatsapp_media>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.whatsapp_media>>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.whatsapp_media>>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.whatsapp_media>>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getWhatsappMediaWhatsappUserIdMediaIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.whatsapp_media>>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getWhatsappMediaWhatsappUserIdMediaIdQueryKey(params, params2)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .whatsapp_media(toValue(params))(toValue(params2))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getDeleteWhatsappMediaWhatsappUserIdMediaIdMutationKey() {
  return ['whatsapp_media', '/whatsapp_media/{whatsapp_user_id}/{media_id}', 'DELETE'] as const
}

export function getDeleteWhatsappMediaWhatsappUserIdMediaIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.whatsapp_media>>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.whatsapp_media>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.whatsapp_media>>[0]>,
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.whatsapp_media>>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<ReturnType<typeof client.whatsapp_media>>['delete']>[0]
      options?: Parameters<ReturnType<ReturnType<typeof client.whatsapp_media>>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteWhatsappMediaWhatsappUserIdMediaIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .whatsapp_media(toValue(params))(toValue(params2))
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteWhatsappMediaWhatsappUserIdMediaId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.whatsapp_media>>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.whatsapp_media>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.whatsapp_media>>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.whatsapp_media>>['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<ReturnType<typeof client.whatsapp_media>>['delete']>[0]
            options?: Parameters<ReturnType<ReturnType<typeof client.whatsapp_media>>['delete']>[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteWhatsappMediaWhatsappUserIdMediaIdMutationOptions<
    TError,
    TOnMutateResult
  >(params, params2)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostWhatsappMessagesMutationKey() {
  return ['whatsapp_messages', '/whatsapp_messages', 'POST'] as const
}

export function getPostWhatsappMessagesMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.whatsapp_messages.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.whatsapp_messages.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.whatsapp_messages.post>[0]
      options?: Parameters<typeof client.whatsapp_messages.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostWhatsappMessagesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.whatsapp_messages.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostWhatsappMessages<
  TError = Exclude<Awaited<ReturnType<typeof client.whatsapp_messages.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.whatsapp_messages.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.whatsapp_messages.post>[0]
            options?: Parameters<typeof client.whatsapp_messages.post>[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostWhatsappMessagesMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPatchWhatsappMessagesMessageIdMutationKey() {
  return ['whatsapp_messages', '/whatsapp_messages/{message_id}', 'PATCH'] as const
}

export function getPatchWhatsappMessagesMessageIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.whatsapp_messages>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.whatsapp_messages>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.whatsapp_messages>['patch']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.whatsapp_messages>['patch']>[0]
      options?: Parameters<ReturnType<typeof client.whatsapp_messages>['patch']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchWhatsappMessagesMessageIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.whatsapp_messages(toValue(params)).patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchWhatsappMessagesMessageId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.whatsapp_messages>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.whatsapp_messages>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.whatsapp_messages>['patch']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.whatsapp_messages>['patch']>[0]
            options?: Parameters<ReturnType<typeof client.whatsapp_messages>['patch']>[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPatchWhatsappMessagesMessageIdMutationOptions<
    TError,
    TOnMutateResult
  >(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getWhatsappUsageAggregationsQueryKey(
  options?: Parameters<typeof client.whatsapp_usage_aggregations.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['whatsapp_usage_aggregations', '/whatsapp_usage_aggregations', keyArgs] as const
}

export function getWhatsappUsageAggregationsQueryOptions(
  options?: Parameters<typeof client.whatsapp_usage_aggregations.get>[0],
) {
  return {
    queryKey: getWhatsappUsageAggregationsQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.whatsapp_usage_aggregations.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useWhatsappUsageAggregations<
  TData = Extract<
    Awaited<ReturnType<typeof client.whatsapp_usage_aggregations.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.whatsapp_usage_aggregations.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.whatsapp_usage_aggregations.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.whatsapp_usage_aggregations.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getWhatsappUsageAggregationsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.whatsapp_usage_aggregations.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getWhatsappUsageAggregationsQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.whatsapp_usage_aggregations.get({
          ...clientOptions,
          fetch: { ...clientOptions?.fetch, signal },
        })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getWhatsappUsersWhatsappUserIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.whatsapp_users>[0]>,
) {
  return ['whatsapp_users', '/whatsapp_users/{whatsapp_user_id}', toValue(params)] as const
}

export function getWhatsappUsersWhatsappUserIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.whatsapp_users>[0]>,
  options?: Parameters<ReturnType<typeof client.whatsapp_users>['get']>[0],
) {
  return {
    queryKey: computed(() => getWhatsappUsersWhatsappUserIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .whatsapp_users(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useWhatsappUsersWhatsappUserId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.whatsapp_users>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.whatsapp_users>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.whatsapp_users>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.whatsapp_users>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.whatsapp_users>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getWhatsappUsersWhatsappUserIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.whatsapp_users>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getWhatsappUsersWhatsappUserIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .whatsapp_users(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPatchWhatsappUsersWhatsappUserIdMutationKey() {
  return ['whatsapp_users', '/whatsapp_users/{whatsapp_user_id}', 'PATCH'] as const
}

export function getPatchWhatsappUsersWhatsappUserIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.whatsapp_users>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.whatsapp_users>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.whatsapp_users>['patch']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.whatsapp_users>['patch']>[0]
      options?: Parameters<ReturnType<typeof client.whatsapp_users>['patch']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchWhatsappUsersWhatsappUserIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.whatsapp_users(toValue(params)).patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchWhatsappUsersWhatsappUserId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.whatsapp_users>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.whatsapp_users>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.whatsapp_users>['patch']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.whatsapp_users>['patch']>[0]
            options?: Parameters<ReturnType<typeof client.whatsapp_users>['patch']>[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPatchWhatsappUsersWhatsappUserIdMutationOptions<
    TError,
    TOnMutateResult
  >(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getWirelessDetailRecordsReportsQueryKey(
  options?: Parameters<typeof client.wireless.detail_records_reports.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['wireless', '/wireless/detail_records_reports', keyArgs] as const
}

export function getWirelessDetailRecordsReportsQueryOptions(
  options?: Parameters<typeof client.wireless.detail_records_reports.get>[0],
) {
  return {
    queryKey: getWirelessDetailRecordsReportsQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.wireless.detail_records_reports.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useWirelessDetailRecordsReports<
  TData = Extract<
    Awaited<ReturnType<typeof client.wireless.detail_records_reports.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.wireless.detail_records_reports.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.wireless.detail_records_reports.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.wireless.detail_records_reports.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getWirelessDetailRecordsReportsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.wireless.detail_records_reports.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getWirelessDetailRecordsReportsQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.wireless.detail_records_reports.get({
          ...clientOptions,
          fetch: { ...clientOptions?.fetch, signal },
        })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPostWirelessDetailRecordsReportsMutationKey() {
  return ['wireless', '/wireless/detail_records_reports', 'POST'] as const
}

export function getPostWirelessDetailRecordsReportsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.wireless.detail_records_reports.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.wireless.detail_records_reports.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.wireless.detail_records_reports.post>[0]
      options?: Parameters<typeof client.wireless.detail_records_reports.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostWirelessDetailRecordsReportsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.wireless.detail_records_reports.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostWirelessDetailRecordsReports<
  TError = Exclude<
    Awaited<ReturnType<typeof client.wireless.detail_records_reports.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.wireless.detail_records_reports.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.wireless.detail_records_reports.post>[0]
            options?: Parameters<typeof client.wireless.detail_records_reports.post>[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostWirelessDetailRecordsReportsMutationOptions<
    TError,
    TOnMutateResult
  >()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getWirelessDetailRecordsReportsIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.wireless.detail_records_reports>[0]>,
) {
  return ['wireless', '/wireless/detail_records_reports/{id}', toValue(params)] as const
}

export function getWirelessDetailRecordsReportsIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.wireless.detail_records_reports>[0]>,
  options?: Parameters<ReturnType<typeof client.wireless.detail_records_reports>['get']>[0],
) {
  return {
    queryKey: computed(() => getWirelessDetailRecordsReportsIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.wireless
        .detail_records_reports(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useWirelessDetailRecordsReportsId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.wireless.detail_records_reports>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.wireless.detail_records_reports>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.wireless.detail_records_reports>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.wireless.detail_records_reports>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.wireless.detail_records_reports>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getWirelessDetailRecordsReportsIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.wireless.detail_records_reports>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getWirelessDetailRecordsReportsIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.wireless
          .detail_records_reports(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getDeleteWirelessDetailRecordsReportsIdMutationKey() {
  return ['wireless', '/wireless/detail_records_reports/{id}', 'DELETE'] as const
}

export function getDeleteWirelessDetailRecordsReportsIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.wireless.detail_records_reports>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.wireless.detail_records_reports>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.wireless.detail_records_reports>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.wireless.detail_records_reports>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.wireless.detail_records_reports>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteWirelessDetailRecordsReportsIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.wireless
        .detail_records_reports(toValue(params))
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteWirelessDetailRecordsReportsId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.wireless.detail_records_reports>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.wireless.detail_records_reports>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.wireless.detail_records_reports>['delete']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<
              ReturnType<typeof client.wireless.detail_records_reports>['delete']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.wireless.detail_records_reports>['delete']
            >[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteWirelessDetailRecordsReportsIdMutationOptions<
    TError,
    TOnMutateResult
  >(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}
