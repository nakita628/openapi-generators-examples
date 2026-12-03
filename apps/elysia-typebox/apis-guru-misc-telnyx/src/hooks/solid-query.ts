import { createQuery, createMutation, queryOptions, mutationOptions } from '@tanstack/solid-query'
import type {
  UndefinedInitialDataOptions,
  CreateMutationOptions,
  QueryClient,
} from '@tanstack/solid-query'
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

export function createPostActionsBulkTelephonyCredentials<
  TError = Exclude<
    Awaited<ReturnType<typeof client.actions.bulk.telephony_credentials.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostActionsBulkTelephonyCredentialsMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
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

export function createDeleteActionsBulkTelephonyCredentials<
  TError = Exclude<
    Awaited<ReturnType<typeof client.actions.bulk.telephony_credentials.delete>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getDeleteActionsBulkTelephonyCredentialsMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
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

export function createPatchActionsBulkTelephonyCredentials<
  TError = Exclude<
    Awaited<ReturnType<typeof client.actions.bulk.telephony_credentials.patch>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPatchActionsBulkTelephonyCredentialsMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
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

export function createPutActionsNetworkPreferencesSimCards<
  TError = Exclude<
    Awaited<ReturnType<typeof client.actions.network_preferences.sim_cards.put>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPutActionsNetworkPreferencesSimCardsMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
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

export function createPostActionsRegisterSimCards<
  TError = Exclude<
    Awaited<ReturnType<typeof client.actions.register.sim_cards.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostActionsRegisterSimCardsMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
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
>(params: Parameters<typeof client.actions>[0]) {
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
      const { data, error } = await client.actions(params).telephony_credentials.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostActionsActionTelephonyCredentials<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.actions>['telephony_credentials']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.actions>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostActionsActionTelephonyCredentialsMutationOptions<
      TError,
      TOnMutateResult
    >(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getAddressesQueryKey(options?: Parameters<typeof client.addresses.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['addresses', '/addresses', keyArgs] as const
}

export function getAddressesQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.addresses.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.addresses.get>>['error'], null>,
>(options?: Parameters<typeof client.addresses.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.addresses.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getAddressesQueryKey>
  >({
    queryKey: getAddressesQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.addresses.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createAddresses<
  TData = Extract<Awaited<ReturnType<typeof client.addresses.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.addresses.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.addresses.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getAddressesQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.addresses.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getAddressesQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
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

export function createPostAddresses<
  TError = Exclude<Awaited<ReturnType<typeof client.addresses.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<Awaited<ReturnType<typeof client.addresses.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.addresses.post>[0]
            options?: Parameters<typeof client.addresses.post>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostAddressesMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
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

export function createPostAddressesActionsValidate<
  TError = Exclude<
    Awaited<ReturnType<typeof client.addresses.actions.validate.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostAddressesActionsValidateMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getAddressesIdQueryKey(params: Parameters<typeof client.addresses>[0]) {
  return ['addresses', '/addresses/{id}', params] as const
}

export function getAddressesIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.addresses>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.addresses>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.addresses>[0],
  options?: Parameters<ReturnType<typeof client.addresses>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.addresses>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getAddressesIdQueryKey>
  >({
    queryKey: getAddressesIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .addresses(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createAddressesId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.addresses>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.addresses>['get']>>['error'], null>,
>(
  params: () => Parameters<typeof client.addresses>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.addresses>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getAddressesIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.addresses>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getAddressesIdQueryOptions<TData, TError>(params(), clientOptions), ...query }
  }, queryClient)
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
>(params: Parameters<typeof client.addresses>[0]) {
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
      const { data, error } = await client.addresses(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createDeleteAddressesId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.addresses>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.addresses>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getDeleteAddressesIdMutationOptions<TError, TOnMutateResult>(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getAuthenticationProvidersQueryKey(
  options?: Parameters<typeof client.authentication_providers.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['authentication_providers', '/authentication_providers', keyArgs] as const
}

export function getAuthenticationProvidersQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.authentication_providers.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.authentication_providers.get>>['error'], null>,
>(options?: Parameters<typeof client.authentication_providers.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.authentication_providers.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getAuthenticationProvidersQueryKey>
  >({
    queryKey: getAuthenticationProvidersQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.authentication_providers.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createAuthenticationProviders<
  TData = Extract<
    Awaited<ReturnType<typeof client.authentication_providers.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.authentication_providers.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<typeof client.authentication_providers.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getAuthenticationProvidersQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.authentication_providers.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getAuthenticationProvidersQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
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

export function createPostAuthenticationProviders<
  TError = Exclude<Awaited<ReturnType<typeof client.authentication_providers.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostAuthenticationProvidersMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getAuthenticationProvidersIdQueryKey(
  params: Parameters<typeof client.authentication_providers>[0],
) {
  return ['authentication_providers', '/authentication_providers/{id}', params] as const
}

export function getAuthenticationProvidersIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.authentication_providers>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.authentication_providers>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.authentication_providers>[0],
  options?: Parameters<ReturnType<typeof client.authentication_providers>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.authentication_providers>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getAuthenticationProvidersIdQueryKey>
  >({
    queryKey: getAuthenticationProvidersIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .authentication_providers(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createAuthenticationProvidersId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.authentication_providers>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.authentication_providers>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.authentication_providers>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.authentication_providers>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getAuthenticationProvidersIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.authentication_providers>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getAuthenticationProvidersIdQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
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
>(params: Parameters<typeof client.authentication_providers>[0]) {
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
      const { data, error } = await client.authentication_providers(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createDeleteAuthenticationProvidersId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.authentication_providers>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.authentication_providers>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getDeleteAuthenticationProvidersIdMutationOptions<
      TError,
      TOnMutateResult
    >(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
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
>(params: Parameters<typeof client.authentication_providers>[0]) {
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
      const { data, error } = await client.authentication_providers(params).patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPatchAuthenticationProvidersId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.authentication_providers>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.authentication_providers>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPatchAuthenticationProvidersIdMutationOptions<
      TError,
      TOnMutateResult
    >(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getAvailablePhoneNumberBlocksQueryKey(
  options?: Parameters<typeof client.available_phone_number_blocks.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['available_phone_number_blocks', '/available_phone_number_blocks', keyArgs] as const
}

export function getAvailablePhoneNumberBlocksQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.available_phone_number_blocks.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.available_phone_number_blocks.get>>['error'],
    null
  >,
>(options?: Parameters<typeof client.available_phone_number_blocks.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.available_phone_number_blocks.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getAvailablePhoneNumberBlocksQueryKey>
  >({
    queryKey: getAvailablePhoneNumberBlocksQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.available_phone_number_blocks.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createAvailablePhoneNumberBlocks<
  TData = Extract<
    Awaited<ReturnType<typeof client.available_phone_number_blocks.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.available_phone_number_blocks.get>>['error'],
    null
  >,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<typeof client.available_phone_number_blocks.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getAvailablePhoneNumberBlocksQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.available_phone_number_blocks.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getAvailablePhoneNumberBlocksQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getAvailablePhoneNumbersQueryKey(
  options?: Parameters<typeof client.available_phone_numbers.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['available_phone_numbers', '/available_phone_numbers', keyArgs] as const
}

export function getAvailablePhoneNumbersQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.available_phone_numbers.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.available_phone_numbers.get>>['error'], null>,
>(options?: Parameters<typeof client.available_phone_numbers.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.available_phone_numbers.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getAvailablePhoneNumbersQueryKey>
  >({
    queryKey: getAvailablePhoneNumbersQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.available_phone_numbers.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createAvailablePhoneNumbers<
  TData = Extract<
    Awaited<ReturnType<typeof client.available_phone_numbers.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.available_phone_numbers.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<typeof client.available_phone_numbers.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getAvailablePhoneNumbersQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.available_phone_numbers.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getAvailablePhoneNumbersQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getBalanceQueryKey() {
  return ['balance', '/balance'] as const
}

export function getBalanceQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.balance.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.balance.get>>['error'], null>,
>(options?: Parameters<typeof client.balance.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.balance.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getBalanceQueryKey>
  >({
    queryKey: getBalanceQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.balance.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createBalance<
  TData = Extract<Awaited<ReturnType<typeof client.balance.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.balance.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.balance.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getBalanceQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.balance.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getBalanceQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getBillingGroupsQueryKey(
  options?: Parameters<typeof client.billing_groups.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['billing_groups', '/billing_groups', keyArgs] as const
}

export function getBillingGroupsQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.billing_groups.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.billing_groups.get>>['error'], null>,
>(options?: Parameters<typeof client.billing_groups.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.billing_groups.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getBillingGroupsQueryKey>
  >({
    queryKey: getBillingGroupsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.billing_groups.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createBillingGroups<
  TData = Extract<Awaited<ReturnType<typeof client.billing_groups.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.billing_groups.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.billing_groups.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getBillingGroupsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.billing_groups.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getBillingGroupsQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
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

export function createPostBillingGroups<
  TError = Exclude<Awaited<ReturnType<typeof client.billing_groups.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<Awaited<ReturnType<typeof client.billing_groups.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.billing_groups.post>[0]
            options?: Parameters<typeof client.billing_groups.post>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostBillingGroupsMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getBillingGroupsIdQueryKey(params: Parameters<typeof client.billing_groups>[0]) {
  return ['billing_groups', '/billing_groups/{id}', params] as const
}

export function getBillingGroupsIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.billing_groups>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.billing_groups>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.billing_groups>[0],
  options?: Parameters<ReturnType<typeof client.billing_groups>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.billing_groups>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getBillingGroupsIdQueryKey>
  >({
    queryKey: getBillingGroupsIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .billing_groups(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createBillingGroupsId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.billing_groups>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.billing_groups>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.billing_groups>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.billing_groups>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getBillingGroupsIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.billing_groups>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getBillingGroupsIdQueryOptions<TData, TError>(params(), clientOptions), ...query }
  }, queryClient)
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
>(params: Parameters<typeof client.billing_groups>[0]) {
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
      const { data, error } = await client.billing_groups(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createDeleteBillingGroupsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.billing_groups>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.billing_groups>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getDeleteBillingGroupsIdMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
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
>(params: Parameters<typeof client.billing_groups>[0]) {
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
      const { data, error } = await client.billing_groups(params).patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPatchBillingGroupsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.billing_groups>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.billing_groups>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPatchBillingGroupsIdMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getCallControlApplicationsQueryKey(
  options?: Parameters<typeof client.call_control_applications.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['call_control_applications', '/call_control_applications', keyArgs] as const
}

export function getCallControlApplicationsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.call_control_applications.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.call_control_applications.get>>['error'], null>,
>(options?: Parameters<typeof client.call_control_applications.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.call_control_applications.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getCallControlApplicationsQueryKey>
  >({
    queryKey: getCallControlApplicationsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.call_control_applications.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createCallControlApplications<
  TData = Extract<
    Awaited<ReturnType<typeof client.call_control_applications.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.call_control_applications.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<typeof client.call_control_applications.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getCallControlApplicationsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.call_control_applications.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getCallControlApplicationsQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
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

export function createPostCallControlApplications<
  TError = Exclude<
    Awaited<ReturnType<typeof client.call_control_applications.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostCallControlApplicationsMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getCallControlApplicationsIdQueryKey(
  params: Parameters<typeof client.call_control_applications>[0],
) {
  return ['call_control_applications', '/call_control_applications/{id}', params] as const
}

export function getCallControlApplicationsIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.call_control_applications>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.call_control_applications>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.call_control_applications>[0],
  options?: Parameters<ReturnType<typeof client.call_control_applications>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.call_control_applications>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getCallControlApplicationsIdQueryKey>
  >({
    queryKey: getCallControlApplicationsIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .call_control_applications(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createCallControlApplicationsId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.call_control_applications>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.call_control_applications>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.call_control_applications>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.call_control_applications>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getCallControlApplicationsIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.call_control_applications>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getCallControlApplicationsIdQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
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
>(params: Parameters<typeof client.call_control_applications>[0]) {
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
      const { data, error } = await client.call_control_applications(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createDeleteCallControlApplicationsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.call_control_applications>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.call_control_applications>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getDeleteCallControlApplicationsIdMutationOptions<
      TError,
      TOnMutateResult
    >(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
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
>(params: Parameters<typeof client.call_control_applications>[0]) {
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
      const { data, error } = await client.call_control_applications(params).patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPatchCallControlApplicationsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.call_control_applications>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.call_control_applications>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPatchCallControlApplicationsIdMutationOptions<
      TError,
      TOnMutateResult
    >(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getCallEventsQueryKey(options?: Parameters<typeof client.call_events.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['call_events', '/call_events', keyArgs] as const
}

export function getCallEventsQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.call_events.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.call_events.get>>['error'], null>,
>(options?: Parameters<typeof client.call_events.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.call_events.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getCallEventsQueryKey>
  >({
    queryKey: getCallEventsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.call_events.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createCallEvents<
  TData = Extract<Awaited<ReturnType<typeof client.call_events.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.call_events.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.call_events.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getCallEventsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.call_events.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getCallEventsQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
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

export function createPostCalls<
  TError = Exclude<Awaited<ReturnType<typeof client.calls.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<Awaited<ReturnType<typeof client.calls.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.calls.post>[0]
            options?: Parameters<typeof client.calls.post>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostCallsMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getCallsCallControlIdQueryKey(params: Parameters<typeof client.calls>[0]) {
  return ['calls', '/calls/{call_control_id}', params] as const
}

export function getCallsCallControlIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.calls>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.calls>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.calls>[0],
  options?: Parameters<ReturnType<typeof client.calls>['get']>[0],
) {
  return queryOptions<
    Extract<Awaited<ReturnType<ReturnType<typeof client.calls>['get']>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getCallsCallControlIdQueryKey>
  >({
    queryKey: getCallsCallControlIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .calls(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createCallsCallControlId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.calls>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.calls>['get']>>['error'], null>,
>(
  params: () => Parameters<typeof client.calls>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.calls>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getCallsCallControlIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.calls>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getCallsCallControlIdQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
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
>(params: Parameters<typeof client.calls>[0]) {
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
      const { data, error } = await client.calls(params).actions.answer.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostCallsCallControlIdActionsAnswer<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.calls>['actions']['answer']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.calls>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostCallsCallControlIdActionsAnswerMutationOptions<
      TError,
      TOnMutateResult
    >(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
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
>(params: Parameters<typeof client.calls>[0]) {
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
      const { data, error } = await client.calls(params).actions.bridge.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostCallsCallControlIdActionsBridge<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.calls>['actions']['bridge']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.calls>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostCallsCallControlIdActionsBridgeMutationOptions<
      TError,
      TOnMutateResult
    >(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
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
>(params: Parameters<typeof client.calls>[0]) {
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
      const { data, error } = await client.calls(params).actions.enqueue.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostCallsCallControlIdActionsEnqueue<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.calls>['actions']['enqueue']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.calls>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostCallsCallControlIdActionsEnqueueMutationOptions<
      TError,
      TOnMutateResult
    >(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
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
>(params: Parameters<typeof client.calls>[0]) {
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
      const { data, error } = await client.calls(params).actions.fork_start.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostCallsCallControlIdActionsForkStart<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.calls>['actions']['fork_start']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.calls>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostCallsCallControlIdActionsForkStartMutationOptions<
      TError,
      TOnMutateResult
    >(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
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
>(params: Parameters<typeof client.calls>[0]) {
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
      const { data, error } = await client.calls(params).actions.fork_stop.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostCallsCallControlIdActionsForkStop<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.calls>['actions']['fork_stop']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.calls>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostCallsCallControlIdActionsForkStopMutationOptions<
      TError,
      TOnMutateResult
    >(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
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
>(params: Parameters<typeof client.calls>[0]) {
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
      const { data, error } = await client.calls(params).actions.gather_stop.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostCallsCallControlIdActionsGatherStop<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.calls>['actions']['gather_stop']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.calls>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostCallsCallControlIdActionsGatherStopMutationOptions<
      TError,
      TOnMutateResult
    >(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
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
>(params: Parameters<typeof client.calls>[0]) {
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
        .calls(params)
        .actions.gather_using_audio.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostCallsCallControlIdActionsGatherUsingAudio<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.calls>['actions']['gather_using_audio']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.calls>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostCallsCallControlIdActionsGatherUsingAudioMutationOptions<
      TError,
      TOnMutateResult
    >(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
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
>(params: Parameters<typeof client.calls>[0]) {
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
        .calls(params)
        .actions.gather_using_speak.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostCallsCallControlIdActionsGatherUsingSpeak<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.calls>['actions']['gather_using_speak']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.calls>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostCallsCallControlIdActionsGatherUsingSpeakMutationOptions<
      TError,
      TOnMutateResult
    >(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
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
>(params: Parameters<typeof client.calls>[0]) {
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
      const { data, error } = await client.calls(params).actions.hangup.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostCallsCallControlIdActionsHangup<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.calls>['actions']['hangup']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.calls>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostCallsCallControlIdActionsHangupMutationOptions<
      TError,
      TOnMutateResult
    >(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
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
>(params: Parameters<typeof client.calls>[0]) {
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
      const { data, error } = await client.calls(params).actions.leave_queue.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostCallsCallControlIdActionsLeaveQueue<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.calls>['actions']['leave_queue']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.calls>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostCallsCallControlIdActionsLeaveQueueMutationOptions<
      TError,
      TOnMutateResult
    >(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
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
>(params: Parameters<typeof client.calls>[0]) {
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
      const { data, error } = await client.calls(params).actions.playback_start.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostCallsCallControlIdActionsPlaybackStart<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.calls>['actions']['playback_start']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.calls>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostCallsCallControlIdActionsPlaybackStartMutationOptions<
      TError,
      TOnMutateResult
    >(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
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
>(params: Parameters<typeof client.calls>[0]) {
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
      const { data, error } = await client.calls(params).actions.playback_stop.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostCallsCallControlIdActionsPlaybackStop<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.calls>['actions']['playback_stop']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.calls>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostCallsCallControlIdActionsPlaybackStopMutationOptions<
      TError,
      TOnMutateResult
    >(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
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
>(params: Parameters<typeof client.calls>[0]) {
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
      const { data, error } = await client.calls(params).actions.record_pause.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostCallsCallControlIdActionsRecordPause<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.calls>['actions']['record_pause']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.calls>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostCallsCallControlIdActionsRecordPauseMutationOptions<
      TError,
      TOnMutateResult
    >(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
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
>(params: Parameters<typeof client.calls>[0]) {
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
      const { data, error } = await client.calls(params).actions.record_resume.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostCallsCallControlIdActionsRecordResume<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.calls>['actions']['record_resume']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.calls>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostCallsCallControlIdActionsRecordResumeMutationOptions<
      TError,
      TOnMutateResult
    >(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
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
>(params: Parameters<typeof client.calls>[0]) {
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
      const { data, error } = await client.calls(params).actions.record_start.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostCallsCallControlIdActionsRecordStart<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.calls>['actions']['record_start']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.calls>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostCallsCallControlIdActionsRecordStartMutationOptions<
      TError,
      TOnMutateResult
    >(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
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
>(params: Parameters<typeof client.calls>[0]) {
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
      const { data, error } = await client.calls(params).actions.record_stop.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostCallsCallControlIdActionsRecordStop<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.calls>['actions']['record_stop']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.calls>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostCallsCallControlIdActionsRecordStopMutationOptions<
      TError,
      TOnMutateResult
    >(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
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
>(params: Parameters<typeof client.calls>[0]) {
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
      const { data, error } = await client.calls(params).actions.refer.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostCallsCallControlIdActionsRefer<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.calls>['actions']['refer']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.calls>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostCallsCallControlIdActionsReferMutationOptions<
      TError,
      TOnMutateResult
    >(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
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
>(params: Parameters<typeof client.calls>[0]) {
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
      const { data, error } = await client.calls(params).actions.reject.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostCallsCallControlIdActionsReject<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.calls>['actions']['reject']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.calls>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostCallsCallControlIdActionsRejectMutationOptions<
      TError,
      TOnMutateResult
    >(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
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
>(params: Parameters<typeof client.calls>[0]) {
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
      const { data, error } = await client.calls(params).actions.send_dtmf.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostCallsCallControlIdActionsSendDtmf<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.calls>['actions']['send_dtmf']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.calls>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostCallsCallControlIdActionsSendDtmfMutationOptions<
      TError,
      TOnMutateResult
    >(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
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
>(params: Parameters<typeof client.calls>[0]) {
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
      const { data, error } = await client.calls(params).actions.speak.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostCallsCallControlIdActionsSpeak<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.calls>['actions']['speak']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.calls>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostCallsCallControlIdActionsSpeakMutationOptions<
      TError,
      TOnMutateResult
    >(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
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
>(params: Parameters<typeof client.calls>[0]) {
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
        .calls(params)
        .actions.transcription_start.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostCallsCallControlIdActionsTranscriptionStart<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.calls>['actions']['transcription_start']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.calls>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostCallsCallControlIdActionsTranscriptionStartMutationOptions<
      TError,
      TOnMutateResult
    >(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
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
>(params: Parameters<typeof client.calls>[0]) {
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
        .calls(params)
        .actions.transcription_stop.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostCallsCallControlIdActionsTranscriptionStop<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.calls>['actions']['transcription_stop']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.calls>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostCallsCallControlIdActionsTranscriptionStopMutationOptions<
      TError,
      TOnMutateResult
    >(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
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
>(params: Parameters<typeof client.calls>[0]) {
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
      const { data, error } = await client.calls(params).actions.transfer.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostCallsCallControlIdActionsTransfer<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.calls>['actions']['transfer']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.calls>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostCallsCallControlIdActionsTransferMutationOptions<
      TError,
      TOnMutateResult
    >(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getCommentsQueryKey(options: Parameters<typeof client.comments.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['comments', '/comments', keyArgs] as const
}

export function getCommentsQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.comments.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.comments.get>>['error'], null>,
>(options: Parameters<typeof client.comments.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.comments.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getCommentsQueryKey>
  >({
    queryKey: getCommentsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.comments.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createComments<
  TData = Extract<Awaited<ReturnType<typeof client.comments.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.comments.get>>['error'], null>,
>(
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.comments.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getCommentsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.comments.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return { ...getCommentsQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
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

export function createPostComments<
  TError = Exclude<Awaited<ReturnType<typeof client.comments.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<Awaited<ReturnType<typeof client.comments.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.comments.post>[0]
            options?: Parameters<typeof client.comments.post>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostCommentsMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getCommentsIdQueryKey(params: Parameters<typeof client.comments>[0]) {
  return ['comments', '/comments/{id}', params] as const
}

export function getCommentsIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.comments>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.comments>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.comments>[0],
  options?: Parameters<ReturnType<typeof client.comments>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.comments>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getCommentsIdQueryKey>
  >({
    queryKey: getCommentsIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .comments(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createCommentsId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.comments>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.comments>['get']>>['error'], null>,
>(
  params: () => Parameters<typeof client.comments>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.comments>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getCommentsIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.comments>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getCommentsIdQueryOptions<TData, TError>(params(), clientOptions), ...query }
  }, queryClient)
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
>(params: Parameters<typeof client.comments>[0]) {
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
      const { data, error } = await client.comments(params).read.patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPatchCommentsIdRead<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.comments>['read']['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.comments>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPatchCommentsIdReadMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getConferencesQueryKey(options?: Parameters<typeof client.conferences.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['conferences', '/conferences', keyArgs] as const
}

export function getConferencesQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.conferences.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.conferences.get>>['error'], null>,
>(options?: Parameters<typeof client.conferences.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.conferences.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getConferencesQueryKey>
  >({
    queryKey: getConferencesQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.conferences.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createConferences<
  TData = Extract<Awaited<ReturnType<typeof client.conferences.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.conferences.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.conferences.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getConferencesQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.conferences.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getConferencesQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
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

export function createPostConferences<
  TError = Exclude<Awaited<ReturnType<typeof client.conferences.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<Awaited<ReturnType<typeof client.conferences.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.conferences.post>[0]
            options?: Parameters<typeof client.conferences.post>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostConferencesMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getConferencesConferenceIdParticipantsQueryKey(
  params: Parameters<typeof client.conferences>[0],
  options?: Parameters<ReturnType<typeof client.conferences>['participants']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['conferences', '/conferences/{conference_id}/participants', params, keyArgs] as const
}

export function getConferencesConferenceIdParticipantsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.conferences>['participants']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.conferences>['participants']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.conferences>[0],
  options?: Parameters<ReturnType<typeof client.conferences>['participants']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.conferences>['participants']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getConferencesConferenceIdParticipantsQueryKey>
  >({
    queryKey: getConferencesConferenceIdParticipantsQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .conferences(params)
        .participants.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createConferencesConferenceIdParticipants<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.conferences>['participants']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.conferences>['participants']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.conferences>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.conferences>['participants']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getConferencesConferenceIdParticipantsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.conferences>['participants']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getConferencesConferenceIdParticipantsQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getConferencesIdQueryKey(params: Parameters<typeof client.conferences>[0]) {
  return ['conferences', '/conferences/{id}', params] as const
}

export function getConferencesIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.conferences>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.conferences>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.conferences>[0],
  options?: Parameters<ReturnType<typeof client.conferences>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.conferences>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getConferencesIdQueryKey>
  >({
    queryKey: getConferencesIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .conferences(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createConferencesId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.conferences>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.conferences>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.conferences>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.conferences>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getConferencesIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.conferences>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getConferencesIdQueryOptions<TData, TError>(params(), clientOptions), ...query }
  }, queryClient)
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
>(params: Parameters<typeof client.conferences>[0]) {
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
        .conferences(params)
        .actions.dial_participant.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostConferencesIdActionsDialParticipant<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.conferences>['actions']['dial_participant']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.conferences>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostConferencesIdActionsDialParticipantMutationOptions<
      TError,
      TOnMutateResult
    >(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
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
>(params: Parameters<typeof client.conferences>[0]) {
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
      const { data, error } = await client.conferences(params).actions.hold.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostConferencesIdActionsHold<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.conferences>['actions']['hold']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.conferences>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostConferencesIdActionsHoldMutationOptions<
      TError,
      TOnMutateResult
    >(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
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
>(params: Parameters<typeof client.conferences>[0]) {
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
      const { data, error } = await client.conferences(params).actions.join.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostConferencesIdActionsJoin<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.conferences>['actions']['join']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.conferences>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostConferencesIdActionsJoinMutationOptions<
      TError,
      TOnMutateResult
    >(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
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
>(params: Parameters<typeof client.conferences>[0]) {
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
      const { data, error } = await client.conferences(params).actions.leave.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostConferencesIdActionsLeave<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.conferences>['actions']['leave']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.conferences>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostConferencesIdActionsLeaveMutationOptions<
      TError,
      TOnMutateResult
    >(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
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
>(params: Parameters<typeof client.conferences>[0]) {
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
      const { data, error } = await client.conferences(params).actions.mute.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostConferencesIdActionsMute<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.conferences>['actions']['mute']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.conferences>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostConferencesIdActionsMuteMutationOptions<
      TError,
      TOnMutateResult
    >(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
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
>(params: Parameters<typeof client.conferences>[0]) {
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
      const { data, error } = await client.conferences(params).actions.play.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostConferencesIdActionsPlay<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.conferences>['actions']['play']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.conferences>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostConferencesIdActionsPlayMutationOptions<
      TError,
      TOnMutateResult
    >(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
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
>(params: Parameters<typeof client.conferences>[0]) {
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
        .conferences(params)
        .actions.record_start.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostConferencesIdActionsRecordStart<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.conferences>['actions']['record_start']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.conferences>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostConferencesIdActionsRecordStartMutationOptions<
      TError,
      TOnMutateResult
    >(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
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
>(params: Parameters<typeof client.conferences>[0]) {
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
        .conferences(params)
        .actions.record_stop.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostConferencesIdActionsRecordStop<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.conferences>['actions']['record_stop']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.conferences>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostConferencesIdActionsRecordStopMutationOptions<
      TError,
      TOnMutateResult
    >(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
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
>(params: Parameters<typeof client.conferences>[0]) {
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
      const { data, error } = await client.conferences(params).actions.speak.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostConferencesIdActionsSpeak<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.conferences>['actions']['speak']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.conferences>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostConferencesIdActionsSpeakMutationOptions<
      TError,
      TOnMutateResult
    >(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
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
>(params: Parameters<typeof client.conferences>[0]) {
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
      const { data, error } = await client.conferences(params).actions.stop.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostConferencesIdActionsStop<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.conferences>['actions']['stop']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.conferences>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostConferencesIdActionsStopMutationOptions<
      TError,
      TOnMutateResult
    >(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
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
>(params: Parameters<typeof client.conferences>[0]) {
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
      const { data, error } = await client.conferences(params).actions.unhold.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostConferencesIdActionsUnhold<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.conferences>['actions']['unhold']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.conferences>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostConferencesIdActionsUnholdMutationOptions<
      TError,
      TOnMutateResult
    >(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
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
>(params: Parameters<typeof client.conferences>[0]) {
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
      const { data, error } = await client.conferences(params).actions.unmute.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostConferencesIdActionsUnmute<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.conferences>['actions']['unmute']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.conferences>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostConferencesIdActionsUnmuteMutationOptions<
      TError,
      TOnMutateResult
    >(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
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
>(params: Parameters<typeof client.conferences>[0]) {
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
      const { data, error } = await client.conferences(params).actions.update.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostConferencesIdActionsUpdate<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.conferences>['actions']['update']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.conferences>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostConferencesIdActionsUpdateMutationOptions<
      TError,
      TOnMutateResult
    >(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getConnectionsQueryKey(options?: Parameters<typeof client.connections.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['connections', '/connections', keyArgs] as const
}

export function getConnectionsQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.connections.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.connections.get>>['error'], null>,
>(options?: Parameters<typeof client.connections.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.connections.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getConnectionsQueryKey>
  >({
    queryKey: getConnectionsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.connections.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createConnections<
  TData = Extract<Awaited<ReturnType<typeof client.connections.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.connections.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.connections.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getConnectionsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.connections.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getConnectionsQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getConnectionsIdQueryKey(params: Parameters<typeof client.connections>[0]) {
  return ['connections', '/connections/{id}', params] as const
}

export function getConnectionsIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.connections>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.connections>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.connections>[0],
  options?: Parameters<ReturnType<typeof client.connections>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.connections>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getConnectionsIdQueryKey>
  >({
    queryKey: getConnectionsIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .connections(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createConnectionsId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.connections>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.connections>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.connections>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.connections>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getConnectionsIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.connections>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getConnectionsIdQueryOptions<TData, TError>(params(), clientOptions), ...query }
  }, queryClient)
}

export function getCredentialConnectionsQueryKey(
  options?: Parameters<typeof client.credential_connections.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['credential_connections', '/credential_connections', keyArgs] as const
}

export function getCredentialConnectionsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.credential_connections.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.credential_connections.get>>['error'], null>,
>(options?: Parameters<typeof client.credential_connections.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.credential_connections.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getCredentialConnectionsQueryKey>
  >({
    queryKey: getCredentialConnectionsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.credential_connections.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createCredentialConnections<
  TData = Extract<
    Awaited<ReturnType<typeof client.credential_connections.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.credential_connections.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<typeof client.credential_connections.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getCredentialConnectionsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.credential_connections.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getCredentialConnectionsQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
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

export function createPostCredentialConnections<
  TError = Exclude<Awaited<ReturnType<typeof client.credential_connections.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostCredentialConnectionsMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getCredentialConnectionsIdQueryKey(
  params: Parameters<typeof client.credential_connections>[0],
) {
  return ['credential_connections', '/credential_connections/{id}', params] as const
}

export function getCredentialConnectionsIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.credential_connections>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.credential_connections>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.credential_connections>[0],
  options?: Parameters<ReturnType<typeof client.credential_connections>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.credential_connections>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getCredentialConnectionsIdQueryKey>
  >({
    queryKey: getCredentialConnectionsIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .credential_connections(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createCredentialConnectionsId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.credential_connections>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.credential_connections>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.credential_connections>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.credential_connections>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getCredentialConnectionsIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.credential_connections>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getCredentialConnectionsIdQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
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
>(params: Parameters<typeof client.credential_connections>[0]) {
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
      const { data, error } = await client.credential_connections(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createDeleteCredentialConnectionsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.credential_connections>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.credential_connections>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getDeleteCredentialConnectionsIdMutationOptions<
      TError,
      TOnMutateResult
    >(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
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
>(params: Parameters<typeof client.credential_connections>[0]) {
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
      const { data, error } = await client.credential_connections(params).patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPatchCredentialConnectionsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.credential_connections>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.credential_connections>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPatchCredentialConnectionsIdMutationOptions<
      TError,
      TOnMutateResult
    >(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getDetailRecordsQueryKey(options: Parameters<typeof client.detail_records.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['detail_records', '/detail_records', keyArgs] as const
}

export function getDetailRecordsQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.detail_records.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.detail_records.get>>['error'], null>,
>(options: Parameters<typeof client.detail_records.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.detail_records.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getDetailRecordsQueryKey>
  >({
    queryKey: getDetailRecordsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.detail_records.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createDetailRecords<
  TData = Extract<Awaited<ReturnType<typeof client.detail_records.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.detail_records.get>>['error'], null>,
>(
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.detail_records.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getDetailRecordsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.detail_records.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return { ...getDetailRecordsQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getDocumentLinksQueryKey(
  options?: Parameters<typeof client.document_links.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['document_links', '/document_links', keyArgs] as const
}

export function getDocumentLinksQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.document_links.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.document_links.get>>['error'], null>,
>(options?: Parameters<typeof client.document_links.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.document_links.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getDocumentLinksQueryKey>
  >({
    queryKey: getDocumentLinksQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.document_links.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createDocumentLinks<
  TData = Extract<Awaited<ReturnType<typeof client.document_links.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.document_links.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.document_links.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getDocumentLinksQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.document_links.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getDocumentLinksQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getDocumentsQueryKey(options?: Parameters<typeof client.documents.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['documents', '/documents', keyArgs] as const
}

export function getDocumentsQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.documents.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.documents.get>>['error'], null>,
>(options?: Parameters<typeof client.documents.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.documents.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getDocumentsQueryKey>
  >({
    queryKey: getDocumentsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.documents.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createDocuments<
  TData = Extract<Awaited<ReturnType<typeof client.documents.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.documents.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.documents.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getDocumentsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.documents.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getDocumentsQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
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

export function createPostDocuments<
  TError = Exclude<Awaited<ReturnType<typeof client.documents.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<Awaited<ReturnType<typeof client.documents.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.documents.post>[0]
            options?: Parameters<typeof client.documents.post>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostDocumentsMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getDocumentsIdQueryKey(params: Parameters<typeof client.documents>[0]) {
  return ['documents', '/documents/{id}', params] as const
}

export function getDocumentsIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.documents>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.documents>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.documents>[0],
  options?: Parameters<ReturnType<typeof client.documents>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.documents>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getDocumentsIdQueryKey>
  >({
    queryKey: getDocumentsIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .documents(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createDocumentsId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.documents>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.documents>['get']>>['error'], null>,
>(
  params: () => Parameters<typeof client.documents>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.documents>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getDocumentsIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.documents>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getDocumentsIdQueryOptions<TData, TError>(params(), clientOptions), ...query }
  }, queryClient)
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
>(params: Parameters<typeof client.documents>[0]) {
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
      const { data, error } = await client.documents(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createDeleteDocumentsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.documents>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.documents>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getDeleteDocumentsIdMutationOptions<TError, TOnMutateResult>(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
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
>(params: Parameters<typeof client.documents>[0]) {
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
      const { data, error } = await client.documents(params).patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPatchDocumentsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.documents>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.documents>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPatchDocumentsIdMutationOptions<TError, TOnMutateResult>(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getDocumentsIdDownloadQueryKey(params: Parameters<typeof client.documents>[0]) {
  return ['documents', '/documents/{id}/download', params] as const
}

export function getDocumentsIdDownloadQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.documents>['download']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.documents>['download']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.documents>[0],
  options?: Parameters<ReturnType<typeof client.documents>['download']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.documents>['download']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getDocumentsIdDownloadQueryKey>
  >({
    queryKey: getDocumentsIdDownloadQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .documents(params)
        .download.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createDocumentsIdDownload<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.documents>['download']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.documents>['download']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.documents>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.documents>['download']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getDocumentsIdDownloadQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.documents>['download']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getDocumentsIdDownloadQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getFaxApplicationsQueryKey(
  options?: Parameters<typeof client.fax_applications.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['fax_applications', '/fax_applications', keyArgs] as const
}

export function getFaxApplicationsQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.fax_applications.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.fax_applications.get>>['error'], null>,
>(options?: Parameters<typeof client.fax_applications.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.fax_applications.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getFaxApplicationsQueryKey>
  >({
    queryKey: getFaxApplicationsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.fax_applications.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createFaxApplications<
  TData = Extract<Awaited<ReturnType<typeof client.fax_applications.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.fax_applications.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.fax_applications.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getFaxApplicationsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.fax_applications.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getFaxApplicationsQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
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

export function createPostFaxApplications<
  TError = Exclude<Awaited<ReturnType<typeof client.fax_applications.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostFaxApplicationsMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getFaxApplicationsIdQueryKey(
  params: Parameters<typeof client.fax_applications>[0],
) {
  return ['fax_applications', '/fax_applications/{id}', params] as const
}

export function getFaxApplicationsIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.fax_applications>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.fax_applications>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.fax_applications>[0],
  options?: Parameters<ReturnType<typeof client.fax_applications>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.fax_applications>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getFaxApplicationsIdQueryKey>
  >({
    queryKey: getFaxApplicationsIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .fax_applications(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createFaxApplicationsId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.fax_applications>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.fax_applications>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.fax_applications>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.fax_applications>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getFaxApplicationsIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.fax_applications>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getFaxApplicationsIdQueryOptions<TData, TError>(params(), clientOptions), ...query }
  }, queryClient)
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
>(params: Parameters<typeof client.fax_applications>[0]) {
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
      const { data, error } = await client.fax_applications(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createDeleteFaxApplicationsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.fax_applications>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.fax_applications>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getDeleteFaxApplicationsIdMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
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
>(params: Parameters<typeof client.fax_applications>[0]) {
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
      const { data, error } = await client.fax_applications(params).patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPatchFaxApplicationsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.fax_applications>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.fax_applications>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPatchFaxApplicationsIdMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getFaxesQueryKey(options?: Parameters<typeof client.faxes.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['faxes', '/faxes', keyArgs] as const
}

export function getFaxesQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.faxes.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.faxes.get>>['error'], null>,
>(options?: Parameters<typeof client.faxes.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.faxes.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getFaxesQueryKey>
  >({
    queryKey: getFaxesQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.faxes.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createFaxes<
  TData = Extract<Awaited<ReturnType<typeof client.faxes.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.faxes.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.faxes.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getFaxesQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.faxes.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getFaxesQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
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

export function createPostFaxes<
  TError = Exclude<Awaited<ReturnType<typeof client.faxes.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<Awaited<ReturnType<typeof client.faxes.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.faxes.post>[0]
            options?: Parameters<typeof client.faxes.post>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostFaxesMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getFaxesIdQueryKey(params: Parameters<typeof client.faxes>[0]) {
  return ['faxes', '/faxes/{id}', params] as const
}

export function getFaxesIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.faxes>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.faxes>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.faxes>[0],
  options?: Parameters<ReturnType<typeof client.faxes>['get']>[0],
) {
  return queryOptions<
    Extract<Awaited<ReturnType<ReturnType<typeof client.faxes>['get']>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getFaxesIdQueryKey>
  >({
    queryKey: getFaxesIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .faxes(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createFaxesId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.faxes>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.faxes>['get']>>['error'], null>,
>(
  params: () => Parameters<typeof client.faxes>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.faxes>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getFaxesIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.faxes>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getFaxesIdQueryOptions<TData, TError>(params(), clientOptions), ...query }
  }, queryClient)
}

export function getDeleteFaxesIdMutationKey() {
  return ['faxes', '/faxes/{id}', 'DELETE'] as const
}

export function getDeleteFaxesIdMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.faxes>['delete']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.faxes>[0]) {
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
      const { data, error } = await client.faxes(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createDeleteFaxesId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.faxes>['delete']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.faxes>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getDeleteFaxesIdMutationOptions<TError, TOnMutateResult>(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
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
>(params: Parameters<typeof client.faxes>[0]) {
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
      const { data, error } = await client.faxes(params).actions.refresh.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostFaxesIdActionsRefresh<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.faxes>['actions']['refresh']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.faxes>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostFaxesIdActionsRefreshMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getFqdnConnectionsQueryKey(
  options?: Parameters<typeof client.fqdn_connections.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['fqdn_connections', '/fqdn_connections', keyArgs] as const
}

export function getFqdnConnectionsQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.fqdn_connections.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.fqdn_connections.get>>['error'], null>,
>(options?: Parameters<typeof client.fqdn_connections.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.fqdn_connections.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getFqdnConnectionsQueryKey>
  >({
    queryKey: getFqdnConnectionsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.fqdn_connections.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createFqdnConnections<
  TData = Extract<Awaited<ReturnType<typeof client.fqdn_connections.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.fqdn_connections.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.fqdn_connections.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getFqdnConnectionsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.fqdn_connections.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getFqdnConnectionsQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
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

export function createPostFqdnConnections<
  TError = Exclude<Awaited<ReturnType<typeof client.fqdn_connections.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostFqdnConnectionsMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getFqdnConnectionsIdQueryKey(
  params: Parameters<typeof client.fqdn_connections>[0],
) {
  return ['fqdn_connections', '/fqdn_connections/{id}', params] as const
}

export function getFqdnConnectionsIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.fqdn_connections>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.fqdn_connections>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.fqdn_connections>[0],
  options?: Parameters<ReturnType<typeof client.fqdn_connections>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.fqdn_connections>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getFqdnConnectionsIdQueryKey>
  >({
    queryKey: getFqdnConnectionsIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .fqdn_connections(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createFqdnConnectionsId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.fqdn_connections>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.fqdn_connections>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.fqdn_connections>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.fqdn_connections>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getFqdnConnectionsIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.fqdn_connections>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getFqdnConnectionsIdQueryOptions<TData, TError>(params(), clientOptions), ...query }
  }, queryClient)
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
>(params: Parameters<typeof client.fqdn_connections>[0]) {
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
      const { data, error } = await client.fqdn_connections(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createDeleteFqdnConnectionsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.fqdn_connections>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.fqdn_connections>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getDeleteFqdnConnectionsIdMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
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
>(params: Parameters<typeof client.fqdn_connections>[0]) {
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
      const { data, error } = await client.fqdn_connections(params).patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPatchFqdnConnectionsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.fqdn_connections>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.fqdn_connections>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPatchFqdnConnectionsIdMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getFqdnsQueryKey(options?: Parameters<typeof client.fqdns.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['fqdns', '/fqdns', keyArgs] as const
}

export function getFqdnsQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.fqdns.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.fqdns.get>>['error'], null>,
>(options?: Parameters<typeof client.fqdns.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.fqdns.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getFqdnsQueryKey>
  >({
    queryKey: getFqdnsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.fqdns.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createFqdns<
  TData = Extract<Awaited<ReturnType<typeof client.fqdns.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.fqdns.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.fqdns.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getFqdnsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.fqdns.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getFqdnsQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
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

export function createPostFqdns<
  TError = Exclude<Awaited<ReturnType<typeof client.fqdns.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<Awaited<ReturnType<typeof client.fqdns.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.fqdns.post>[0]
            options?: Parameters<typeof client.fqdns.post>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostFqdnsMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getFqdnsIdQueryKey(params: Parameters<typeof client.fqdns>[0]) {
  return ['fqdns', '/fqdns/{id}', params] as const
}

export function getFqdnsIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.fqdns>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.fqdns>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.fqdns>[0],
  options?: Parameters<ReturnType<typeof client.fqdns>['get']>[0],
) {
  return queryOptions<
    Extract<Awaited<ReturnType<ReturnType<typeof client.fqdns>['get']>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getFqdnsIdQueryKey>
  >({
    queryKey: getFqdnsIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .fqdns(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createFqdnsId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.fqdns>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.fqdns>['get']>>['error'], null>,
>(
  params: () => Parameters<typeof client.fqdns>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.fqdns>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getFqdnsIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.fqdns>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getFqdnsIdQueryOptions<TData, TError>(params(), clientOptions), ...query }
  }, queryClient)
}

export function getDeleteFqdnsIdMutationKey() {
  return ['fqdns', '/fqdns/{id}', 'DELETE'] as const
}

export function getDeleteFqdnsIdMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.fqdns>['delete']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.fqdns>[0]) {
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
      const { data, error } = await client.fqdns(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createDeleteFqdnsId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.fqdns>['delete']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.fqdns>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getDeleteFqdnsIdMutationOptions<TError, TOnMutateResult>(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPatchFqdnsIdMutationKey() {
  return ['fqdns', '/fqdns/{id}', 'PATCH'] as const
}

export function getPatchFqdnsIdMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.fqdns>['patch']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.fqdns>[0]) {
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
      const { data, error } = await client.fqdns(params).patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPatchFqdnsId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.fqdns>['patch']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.fqdns>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPatchFqdnsIdMutationOptions<TError, TOnMutateResult>(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getInventoryCoverageQueryKey(
  options: Parameters<typeof client.inventory_coverage.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['inventory_coverage', '/inventory_coverage', keyArgs] as const
}

export function getInventoryCoverageQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.inventory_coverage.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.inventory_coverage.get>>['error'], null>,
>(options: Parameters<typeof client.inventory_coverage.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.inventory_coverage.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getInventoryCoverageQueryKey>
  >({
    queryKey: getInventoryCoverageQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.inventory_coverage.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createInventoryCoverage<
  TData = Extract<
    Awaited<ReturnType<typeof client.inventory_coverage.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.inventory_coverage.get>>['error'], null>,
>(
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<typeof client.inventory_coverage.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getInventoryCoverageQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.inventory_coverage.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return { ...getInventoryCoverageQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getIpConnectionsQueryKey(
  options?: Parameters<typeof client.ip_connections.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['ip_connections', '/ip_connections', keyArgs] as const
}

export function getIpConnectionsQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.ip_connections.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.ip_connections.get>>['error'], null>,
>(options?: Parameters<typeof client.ip_connections.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.ip_connections.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getIpConnectionsQueryKey>
  >({
    queryKey: getIpConnectionsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.ip_connections.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createIpConnections<
  TData = Extract<Awaited<ReturnType<typeof client.ip_connections.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.ip_connections.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.ip_connections.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getIpConnectionsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.ip_connections.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getIpConnectionsQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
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

export function createPostIpConnections<
  TError = Exclude<Awaited<ReturnType<typeof client.ip_connections.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<Awaited<ReturnType<typeof client.ip_connections.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.ip_connections.post>[0]
            options?: Parameters<typeof client.ip_connections.post>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostIpConnectionsMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getIpConnectionsIdQueryKey(params: Parameters<typeof client.ip_connections>[0]) {
  return ['ip_connections', '/ip_connections/{id}', params] as const
}

export function getIpConnectionsIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.ip_connections>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.ip_connections>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.ip_connections>[0],
  options?: Parameters<ReturnType<typeof client.ip_connections>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.ip_connections>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getIpConnectionsIdQueryKey>
  >({
    queryKey: getIpConnectionsIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .ip_connections(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createIpConnectionsId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.ip_connections>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.ip_connections>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.ip_connections>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.ip_connections>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getIpConnectionsIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.ip_connections>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getIpConnectionsIdQueryOptions<TData, TError>(params(), clientOptions), ...query }
  }, queryClient)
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
>(params: Parameters<typeof client.ip_connections>[0]) {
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
      const { data, error } = await client.ip_connections(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createDeleteIpConnectionsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.ip_connections>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.ip_connections>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getDeleteIpConnectionsIdMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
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
>(params: Parameters<typeof client.ip_connections>[0]) {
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
      const { data, error } = await client.ip_connections(params).patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPatchIpConnectionsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.ip_connections>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.ip_connections>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPatchIpConnectionsIdMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getIpsQueryKey(options?: Parameters<typeof client.ips.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['ips', '/ips', keyArgs] as const
}

export function getIpsQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.ips.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.ips.get>>['error'], null>,
>(options?: Parameters<typeof client.ips.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.ips.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getIpsQueryKey>
  >({
    queryKey: getIpsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.ips.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createIps<
  TData = Extract<Awaited<ReturnType<typeof client.ips.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.ips.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.ips.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getIpsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.ips.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getIpsQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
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

export function createPostIps<
  TError = Exclude<Awaited<ReturnType<typeof client.ips.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<Awaited<ReturnType<typeof client.ips.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.ips.post>[0]
            options?: Parameters<typeof client.ips.post>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostIpsMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getIpsIdQueryKey(params: Parameters<typeof client.ips>[0]) {
  return ['ips', '/ips/{id}', params] as const
}

export function getIpsIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.ips>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.ips>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.ips>[0],
  options?: Parameters<ReturnType<typeof client.ips>['get']>[0],
) {
  return queryOptions<
    Extract<Awaited<ReturnType<ReturnType<typeof client.ips>['get']>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getIpsIdQueryKey>
  >({
    queryKey: getIpsIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .ips(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createIpsId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.ips>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.ips>['get']>>['error'], null>,
>(
  params: () => Parameters<typeof client.ips>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.ips>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getIpsIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.ips>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getIpsIdQueryOptions<TData, TError>(params(), clientOptions), ...query }
  }, queryClient)
}

export function getDeleteIpsIdMutationKey() {
  return ['ips', '/ips/{id}', 'DELETE'] as const
}

export function getDeleteIpsIdMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.ips>['delete']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.ips>[0]) {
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
      const { data, error } = await client.ips(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createDeleteIpsId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.ips>['delete']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.ips>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getDeleteIpsIdMutationOptions<TError, TOnMutateResult>(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPatchIpsIdMutationKey() {
  return ['ips', '/ips/{id}', 'PATCH'] as const
}

export function getPatchIpsIdMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.ips>['patch']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.ips>[0]) {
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
      const { data, error } = await client.ips(params).patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPatchIpsId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.ips>['patch']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.ips>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPatchIpsIdMutationOptions<TError, TOnMutateResult>(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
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

export function createPostLedgerBillingGroupReports<
  TError = Exclude<
    Awaited<ReturnType<typeof client.ledger_billing_group_reports.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostLedgerBillingGroupReportsMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getLedgerBillingGroupReportsIdQueryKey(
  params: Parameters<typeof client.ledger_billing_group_reports>[0],
) {
  return ['ledger_billing_group_reports', '/ledger_billing_group_reports/{id}', params] as const
}

export function getLedgerBillingGroupReportsIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.ledger_billing_group_reports>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.ledger_billing_group_reports>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.ledger_billing_group_reports>[0],
  options?: Parameters<ReturnType<typeof client.ledger_billing_group_reports>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.ledger_billing_group_reports>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getLedgerBillingGroupReportsIdQueryKey>
  >({
    queryKey: getLedgerBillingGroupReportsIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .ledger_billing_group_reports(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createLedgerBillingGroupReportsId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.ledger_billing_group_reports>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.ledger_billing_group_reports>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.ledger_billing_group_reports>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.ledger_billing_group_reports>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getLedgerBillingGroupReportsIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.ledger_billing_group_reports>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getLedgerBillingGroupReportsIdQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getManagedAccountsQueryKey(
  options?: Parameters<typeof client.managed_accounts.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['managed_accounts', '/managed_accounts', keyArgs] as const
}

export function getManagedAccountsQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.managed_accounts.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.managed_accounts.get>>['error'], null>,
>(options?: Parameters<typeof client.managed_accounts.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.managed_accounts.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getManagedAccountsQueryKey>
  >({
    queryKey: getManagedAccountsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.managed_accounts.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createManagedAccounts<
  TData = Extract<Awaited<ReturnType<typeof client.managed_accounts.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.managed_accounts.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.managed_accounts.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getManagedAccountsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.managed_accounts.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getManagedAccountsQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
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

export function createPostManagedAccounts<
  TError = Exclude<Awaited<ReturnType<typeof client.managed_accounts.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostManagedAccountsMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getManagedAccountsIdQueryKey(
  params: Parameters<typeof client.managed_accounts>[0],
) {
  return ['managed_accounts', '/managed_accounts/{id}', params] as const
}

export function getManagedAccountsIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.managed_accounts>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.managed_accounts>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.managed_accounts>[0],
  options?: Parameters<ReturnType<typeof client.managed_accounts>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.managed_accounts>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getManagedAccountsIdQueryKey>
  >({
    queryKey: getManagedAccountsIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .managed_accounts(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createManagedAccountsId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.managed_accounts>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.managed_accounts>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.managed_accounts>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.managed_accounts>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getManagedAccountsIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.managed_accounts>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getManagedAccountsIdQueryOptions<TData, TError>(params(), clientOptions), ...query }
  }, queryClient)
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
>(params: Parameters<typeof client.managed_accounts>[0]) {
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
        .managed_accounts(params)
        .actions.disable.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostManagedAccountsIdActionsDisable<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.managed_accounts>['actions']['disable']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.managed_accounts>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostManagedAccountsIdActionsDisableMutationOptions<
      TError,
      TOnMutateResult
    >(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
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
>(params: Parameters<typeof client.managed_accounts>[0]) {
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
        .managed_accounts(params)
        .actions.enable.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostManagedAccountsIdActionsEnable<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.managed_accounts>['actions']['enable']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.managed_accounts>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostManagedAccountsIdActionsEnableMutationOptions<
      TError,
      TOnMutateResult
    >(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getMediaQueryKey() {
  return ['media', '/media'] as const
}

export function getMediaQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.media.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.media.get>>['error'], null>,
>(options?: Parameters<typeof client.media.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.media.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getMediaQueryKey>
  >({
    queryKey: getMediaQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.media.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createMedia<
  TData = Extract<Awaited<ReturnType<typeof client.media.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.media.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.media.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getMediaQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.media.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getMediaQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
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

export function createPostMedia<
  TError = Exclude<Awaited<ReturnType<typeof client.media.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<Awaited<ReturnType<typeof client.media.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.media.post>[0]
            options?: Parameters<typeof client.media.post>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostMediaMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getMediaMediaNameQueryKey(params: Parameters<typeof client.media>[0]) {
  return ['media', '/media/{media_name}', params] as const
}

export function getMediaMediaNameQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.media>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.media>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.media>[0],
  options?: Parameters<ReturnType<typeof client.media>['get']>[0],
) {
  return queryOptions<
    Extract<Awaited<ReturnType<ReturnType<typeof client.media>['get']>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getMediaMediaNameQueryKey>
  >({
    queryKey: getMediaMediaNameQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .media(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createMediaMediaName<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.media>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.media>['get']>>['error'], null>,
>(
  params: () => Parameters<typeof client.media>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.media>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getMediaMediaNameQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.media>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getMediaMediaNameQueryOptions<TData, TError>(params(), clientOptions), ...query }
  }, queryClient)
}

export function getPutMediaMediaNameMutationKey() {
  return ['media', '/media/{media_name}', 'PUT'] as const
}

export function getPutMediaMediaNameMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.media>['put']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.media>[0]) {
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
      const { data, error } = await client.media(params).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPutMediaMediaName<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.media>['put']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.media>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPutMediaMediaNameMutationOptions<TError, TOnMutateResult>(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getDeleteMediaMediaNameMutationKey() {
  return ['media', '/media/{media_name}', 'DELETE'] as const
}

export function getDeleteMediaMediaNameMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.media>['delete']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.media>[0]) {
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
      const { data, error } = await client.media(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createDeleteMediaMediaName<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.media>['delete']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.media>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getDeleteMediaMediaNameMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getMediaMediaNameDownloadQueryKey(params: Parameters<typeof client.media>[0]) {
  return ['media', '/media/{media_name}/download', params] as const
}

export function getMediaMediaNameDownloadQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.media>['download']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.media>['download']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.media>[0],
  options?: Parameters<ReturnType<typeof client.media>['download']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.media>['download']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getMediaMediaNameDownloadQueryKey>
  >({
    queryKey: getMediaMediaNameDownloadQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .media(params)
        .download.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createMediaMediaNameDownload<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.media>['download']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.media>['download']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.media>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.media>['download']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getMediaMediaNameDownloadQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.media>['download']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getMediaMediaNameDownloadQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getMessageDetailRecordsQueryKey(
  options: Parameters<typeof client.message_detail_records.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['message_detail_records', '/message_detail_records', keyArgs] as const
}

export function getMessageDetailRecordsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.message_detail_records.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.message_detail_records.get>>['error'], null>,
>(options: Parameters<typeof client.message_detail_records.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.message_detail_records.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getMessageDetailRecordsQueryKey>
  >({
    queryKey: getMessageDetailRecordsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.message_detail_records.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createMessageDetailRecords<
  TData = Extract<
    Awaited<ReturnType<typeof client.message_detail_records.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.message_detail_records.get>>['error'], null>,
>(
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<typeof client.message_detail_records.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getMessageDetailRecordsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.message_detail_records.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return { ...getMessageDetailRecordsQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getMessageDetailRecordsIdMessageBodyQueryKey(
  params: Parameters<typeof client.message_detail_records>[0],
) {
  return ['message_detail_records', '/message_detail_records/{id}/message_body', params] as const
}

export function getMessageDetailRecordsIdMessageBodyQueryOptions<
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
  params: Parameters<typeof client.message_detail_records>[0],
  options?: Parameters<ReturnType<typeof client.message_detail_records>['message_body']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.message_detail_records>['message_body']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getMessageDetailRecordsIdMessageBodyQueryKey>
  >({
    queryKey: getMessageDetailRecordsIdMessageBodyQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .message_detail_records(params)
        .message_body.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createMessageDetailRecordsIdMessageBody<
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
  params: () => Parameters<typeof client.message_detail_records>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.message_detail_records>['message_body']['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getMessageDetailRecordsIdMessageBodyQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.message_detail_records>['message_body']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getMessageDetailRecordsIdMessageBodyQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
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

export function createPostMessages<
  TError = Exclude<Awaited<ReturnType<typeof client.messages.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<Awaited<ReturnType<typeof client.messages.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.messages.post>[0]
            options?: Parameters<typeof client.messages.post>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostMessagesMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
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

export function createPostMessagesLongCode<
  TError = Exclude<Awaited<ReturnType<typeof client.messages.long_code.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostMessagesLongCodeMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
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

export function createPostMessagesNumberPool<
  TError = Exclude<Awaited<ReturnType<typeof client.messages.number_pool.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostMessagesNumberPoolMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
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

export function createPostMessagesShortCode<
  TError = Exclude<Awaited<ReturnType<typeof client.messages.short_code.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostMessagesShortCodeMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getMessagesIdQueryKey(params: Parameters<typeof client.messages>[0]) {
  return ['messages', '/messages/{id}', params] as const
}

export function getMessagesIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.messages>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.messages>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.messages>[0],
  options?: Parameters<ReturnType<typeof client.messages>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.messages>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getMessagesIdQueryKey>
  >({
    queryKey: getMessagesIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .messages(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createMessagesId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.messages>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.messages>['get']>>['error'], null>,
>(
  params: () => Parameters<typeof client.messages>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.messages>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getMessagesIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.messages>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getMessagesIdQueryOptions<TData, TError>(params(), clientOptions), ...query }
  }, queryClient)
}

export function getMessagingHostedNumberOrdersQueryKey(
  options?: Parameters<typeof client.messaging_hosted_number_orders.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['messaging_hosted_number_orders', '/messaging_hosted_number_orders', keyArgs] as const
}

export function getMessagingHostedNumberOrdersQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.messaging_hosted_number_orders.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.messaging_hosted_number_orders.get>>['error'],
    null
  >,
>(options?: Parameters<typeof client.messaging_hosted_number_orders.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.messaging_hosted_number_orders.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getMessagingHostedNumberOrdersQueryKey>
  >({
    queryKey: getMessagingHostedNumberOrdersQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.messaging_hosted_number_orders.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createMessagingHostedNumberOrders<
  TData = Extract<
    Awaited<ReturnType<typeof client.messaging_hosted_number_orders.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.messaging_hosted_number_orders.get>>['error'],
    null
  >,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<typeof client.messaging_hosted_number_orders.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getMessagingHostedNumberOrdersQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.messaging_hosted_number_orders.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getMessagingHostedNumberOrdersQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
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

export function createPostMessagingHostedNumberOrders<
  TError = Exclude<
    Awaited<ReturnType<typeof client.messaging_hosted_number_orders.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostMessagingHostedNumberOrdersMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getMessagingHostedNumberOrdersIdQueryKey(
  params: Parameters<typeof client.messaging_hosted_number_orders>[0],
) {
  return ['messaging_hosted_number_orders', '/messaging_hosted_number_orders/{id}', params] as const
}

export function getMessagingHostedNumberOrdersIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.messaging_hosted_number_orders>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.messaging_hosted_number_orders>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.messaging_hosted_number_orders>[0],
  options?: Parameters<ReturnType<typeof client.messaging_hosted_number_orders>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.messaging_hosted_number_orders>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getMessagingHostedNumberOrdersIdQueryKey>
  >({
    queryKey: getMessagingHostedNumberOrdersIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .messaging_hosted_number_orders(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createMessagingHostedNumberOrdersId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.messaging_hosted_number_orders>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.messaging_hosted_number_orders>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.messaging_hosted_number_orders>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.messaging_hosted_number_orders>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getMessagingHostedNumberOrdersIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.messaging_hosted_number_orders>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getMessagingHostedNumberOrdersIdQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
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
>(params: Parameters<typeof client.messaging_hosted_number_orders>[0]) {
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
        .messaging_hosted_number_orders(params)
        .actions.file_upload.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostMessagingHostedNumberOrdersIdActionsFileUpload<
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
  params: () => Parameters<typeof client.messaging_hosted_number_orders>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostMessagingHostedNumberOrdersIdActionsFileUploadMutationOptions<
      TError,
      TOnMutateResult
    >(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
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
>(params: Parameters<typeof client.messaging_hosted_numbers>[0]) {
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
      const { data, error } = await client.messaging_hosted_numbers(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createDeleteMessagingHostedNumbersId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.messaging_hosted_numbers>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.messaging_hosted_numbers>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getDeleteMessagingHostedNumbersIdMutationOptions<
      TError,
      TOnMutateResult
    >(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getMessagingProfileMetricsQueryKey(
  options?: Parameters<typeof client.messaging_profile_metrics.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['messaging_profile_metrics', '/messaging_profile_metrics', keyArgs] as const
}

export function getMessagingProfileMetricsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.messaging_profile_metrics.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.messaging_profile_metrics.get>>['error'], null>,
>(options?: Parameters<typeof client.messaging_profile_metrics.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.messaging_profile_metrics.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getMessagingProfileMetricsQueryKey>
  >({
    queryKey: getMessagingProfileMetricsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.messaging_profile_metrics.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createMessagingProfileMetrics<
  TData = Extract<
    Awaited<ReturnType<typeof client.messaging_profile_metrics.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.messaging_profile_metrics.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<typeof client.messaging_profile_metrics.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getMessagingProfileMetricsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.messaging_profile_metrics.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getMessagingProfileMetricsQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getMessagingProfilesQueryKey(
  options?: Parameters<typeof client.messaging_profiles.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['messaging_profiles', '/messaging_profiles', keyArgs] as const
}

export function getMessagingProfilesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.messaging_profiles.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.messaging_profiles.get>>['error'], null>,
>(options?: Parameters<typeof client.messaging_profiles.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.messaging_profiles.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getMessagingProfilesQueryKey>
  >({
    queryKey: getMessagingProfilesQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.messaging_profiles.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createMessagingProfiles<
  TData = Extract<
    Awaited<ReturnType<typeof client.messaging_profiles.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.messaging_profiles.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<typeof client.messaging_profiles.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getMessagingProfilesQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.messaging_profiles.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getMessagingProfilesQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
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

export function createPostMessagingProfiles<
  TError = Exclude<Awaited<ReturnType<typeof client.messaging_profiles.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostMessagingProfilesMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getMessagingProfilesIdQueryKey(
  params: Parameters<typeof client.messaging_profiles>[0],
) {
  return ['messaging_profiles', '/messaging_profiles/{id}', params] as const
}

export function getMessagingProfilesIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.messaging_profiles>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.messaging_profiles>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.messaging_profiles>[0],
  options?: Parameters<ReturnType<typeof client.messaging_profiles>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.messaging_profiles>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getMessagingProfilesIdQueryKey>
  >({
    queryKey: getMessagingProfilesIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .messaging_profiles(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createMessagingProfilesId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.messaging_profiles>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.messaging_profiles>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.messaging_profiles>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.messaging_profiles>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getMessagingProfilesIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.messaging_profiles>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getMessagingProfilesIdQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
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
>(params: Parameters<typeof client.messaging_profiles>[0]) {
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
      const { data, error } = await client.messaging_profiles(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createDeleteMessagingProfilesId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.messaging_profiles>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.messaging_profiles>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getDeleteMessagingProfilesIdMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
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
>(params: Parameters<typeof client.messaging_profiles>[0]) {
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
      const { data, error } = await client.messaging_profiles(params).patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPatchMessagingProfilesId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.messaging_profiles>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.messaging_profiles>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPatchMessagingProfilesIdMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getMessagingProfilesIdMetricsQueryKey(
  params: Parameters<typeof client.messaging_profiles>[0],
  options?: Parameters<ReturnType<typeof client.messaging_profiles>['metrics']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['messaging_profiles', '/messaging_profiles/{id}/metrics', params, keyArgs] as const
}

export function getMessagingProfilesIdMetricsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.messaging_profiles>['metrics']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.messaging_profiles>['metrics']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.messaging_profiles>[0],
  options?: Parameters<ReturnType<typeof client.messaging_profiles>['metrics']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.messaging_profiles>['metrics']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getMessagingProfilesIdMetricsQueryKey>
  >({
    queryKey: getMessagingProfilesIdMetricsQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .messaging_profiles(params)
        .metrics.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createMessagingProfilesIdMetrics<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.messaging_profiles>['metrics']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.messaging_profiles>['metrics']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.messaging_profiles>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.messaging_profiles>['metrics']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getMessagingProfilesIdMetricsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.messaging_profiles>['metrics']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getMessagingProfilesIdMetricsQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getMessagingProfilesIdPhoneNumbersQueryKey(
  params: Parameters<typeof client.messaging_profiles>[0],
  options?: Parameters<ReturnType<typeof client.messaging_profiles>['phone_numbers']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['messaging_profiles', '/messaging_profiles/{id}/phone_numbers', params, keyArgs] as const
}

export function getMessagingProfilesIdPhoneNumbersQueryOptions<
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
  params: Parameters<typeof client.messaging_profiles>[0],
  options?: Parameters<ReturnType<typeof client.messaging_profiles>['phone_numbers']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.messaging_profiles>['phone_numbers']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getMessagingProfilesIdPhoneNumbersQueryKey>
  >({
    queryKey: getMessagingProfilesIdPhoneNumbersQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .messaging_profiles(params)
        .phone_numbers.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createMessagingProfilesIdPhoneNumbers<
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
  params: () => Parameters<typeof client.messaging_profiles>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.messaging_profiles>['phone_numbers']['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getMessagingProfilesIdPhoneNumbersQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.messaging_profiles>['phone_numbers']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getMessagingProfilesIdPhoneNumbersQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getMessagingProfilesIdShortCodesQueryKey(
  params: Parameters<typeof client.messaging_profiles>[0],
  options?: Parameters<ReturnType<typeof client.messaging_profiles>['short_codes']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['messaging_profiles', '/messaging_profiles/{id}/short_codes', params, keyArgs] as const
}

export function getMessagingProfilesIdShortCodesQueryOptions<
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
  params: Parameters<typeof client.messaging_profiles>[0],
  options?: Parameters<ReturnType<typeof client.messaging_profiles>['short_codes']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.messaging_profiles>['short_codes']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getMessagingProfilesIdShortCodesQueryKey>
  >({
    queryKey: getMessagingProfilesIdShortCodesQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .messaging_profiles(params)
        .short_codes.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createMessagingProfilesIdShortCodes<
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
  params: () => Parameters<typeof client.messaging_profiles>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.messaging_profiles>['short_codes']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getMessagingProfilesIdShortCodesQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.messaging_profiles>['short_codes']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getMessagingProfilesIdShortCodesQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getMessagingUrlDomainsQueryKey(
  options?: Parameters<typeof client.messaging_url_domains.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['messaging_url_domains', '/messaging_url_domains', keyArgs] as const
}

export function getMessagingUrlDomainsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.messaging_url_domains.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.messaging_url_domains.get>>['error'], null>,
>(options?: Parameters<typeof client.messaging_url_domains.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.messaging_url_domains.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getMessagingUrlDomainsQueryKey>
  >({
    queryKey: getMessagingUrlDomainsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.messaging_url_domains.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createMessagingUrlDomains<
  TData = Extract<
    Awaited<ReturnType<typeof client.messaging_url_domains.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.messaging_url_domains.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<typeof client.messaging_url_domains.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getMessagingUrlDomainsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.messaging_url_domains.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getMessagingUrlDomainsQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getMobileOperatorNetworksQueryKey(
  options?: Parameters<typeof client.mobile_operator_networks.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['mobile_operator_networks', '/mobile_operator_networks', keyArgs] as const
}

export function getMobileOperatorNetworksQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.mobile_operator_networks.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.mobile_operator_networks.get>>['error'], null>,
>(options?: Parameters<typeof client.mobile_operator_networks.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.mobile_operator_networks.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getMobileOperatorNetworksQueryKey>
  >({
    queryKey: getMobileOperatorNetworksQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.mobile_operator_networks.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createMobileOperatorNetworks<
  TData = Extract<
    Awaited<ReturnType<typeof client.mobile_operator_networks.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.mobile_operator_networks.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<typeof client.mobile_operator_networks.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getMobileOperatorNetworksQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.mobile_operator_networks.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getMobileOperatorNetworksQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getNotificationChannelsQueryKey(
  options?: Parameters<typeof client.notification_channels.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['notification_channels', '/notification_channels', keyArgs] as const
}

export function getNotificationChannelsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.notification_channels.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.notification_channels.get>>['error'], null>,
>(options?: Parameters<typeof client.notification_channels.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.notification_channels.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getNotificationChannelsQueryKey>
  >({
    queryKey: getNotificationChannelsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.notification_channels.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createNotificationChannels<
  TData = Extract<
    Awaited<ReturnType<typeof client.notification_channels.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.notification_channels.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<typeof client.notification_channels.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getNotificationChannelsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.notification_channels.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getNotificationChannelsQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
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

export function createPostNotificationChannels<
  TError = Exclude<Awaited<ReturnType<typeof client.notification_channels.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostNotificationChannelsMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getNotificationChannelsIdQueryKey(
  params: Parameters<typeof client.notification_channels>[0],
) {
  return ['notification_channels', '/notification_channels/{id}', params] as const
}

export function getNotificationChannelsIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.notification_channels>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.notification_channels>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.notification_channels>[0],
  options?: Parameters<ReturnType<typeof client.notification_channels>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.notification_channels>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getNotificationChannelsIdQueryKey>
  >({
    queryKey: getNotificationChannelsIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .notification_channels(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createNotificationChannelsId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.notification_channels>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.notification_channels>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.notification_channels>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.notification_channels>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getNotificationChannelsIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.notification_channels>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getNotificationChannelsIdQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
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
>(params: Parameters<typeof client.notification_channels>[0]) {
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
      const { data, error } = await client.notification_channels(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createDeleteNotificationChannelsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.notification_channels>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.notification_channels>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getDeleteNotificationChannelsIdMutationOptions<
      TError,
      TOnMutateResult
    >(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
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
>(params: Parameters<typeof client.notification_channels>[0]) {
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
      const { data, error } = await client.notification_channels(params).patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPatchNotificationChannelsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.notification_channels>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.notification_channels>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPatchNotificationChannelsIdMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getNotificationEventConditionsQueryKey(
  options?: Parameters<typeof client.notification_event_conditions.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['notification_event_conditions', '/notification_event_conditions', keyArgs] as const
}

export function getNotificationEventConditionsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.notification_event_conditions.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.notification_event_conditions.get>>['error'],
    null
  >,
>(options?: Parameters<typeof client.notification_event_conditions.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.notification_event_conditions.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getNotificationEventConditionsQueryKey>
  >({
    queryKey: getNotificationEventConditionsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.notification_event_conditions.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createNotificationEventConditions<
  TData = Extract<
    Awaited<ReturnType<typeof client.notification_event_conditions.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.notification_event_conditions.get>>['error'],
    null
  >,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<typeof client.notification_event_conditions.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getNotificationEventConditionsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.notification_event_conditions.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getNotificationEventConditionsQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getNotificationEventsQueryKey(
  options?: Parameters<typeof client.notification_events.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['notification_events', '/notification_events', keyArgs] as const
}

export function getNotificationEventsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.notification_events.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.notification_events.get>>['error'], null>,
>(options?: Parameters<typeof client.notification_events.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.notification_events.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getNotificationEventsQueryKey>
  >({
    queryKey: getNotificationEventsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.notification_events.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createNotificationEvents<
  TData = Extract<
    Awaited<ReturnType<typeof client.notification_events.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.notification_events.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<typeof client.notification_events.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getNotificationEventsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.notification_events.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getNotificationEventsQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getNotificationProfilesQueryKey(
  options?: Parameters<typeof client.notification_profiles.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['notification_profiles', '/notification_profiles', keyArgs] as const
}

export function getNotificationProfilesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.notification_profiles.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.notification_profiles.get>>['error'], null>,
>(options?: Parameters<typeof client.notification_profiles.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.notification_profiles.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getNotificationProfilesQueryKey>
  >({
    queryKey: getNotificationProfilesQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.notification_profiles.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createNotificationProfiles<
  TData = Extract<
    Awaited<ReturnType<typeof client.notification_profiles.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.notification_profiles.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<typeof client.notification_profiles.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getNotificationProfilesQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.notification_profiles.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getNotificationProfilesQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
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

export function createPostNotificationProfiles<
  TError = Exclude<Awaited<ReturnType<typeof client.notification_profiles.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostNotificationProfilesMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getNotificationProfilesIdQueryKey(
  params: Parameters<typeof client.notification_profiles>[0],
) {
  return ['notification_profiles', '/notification_profiles/{id}', params] as const
}

export function getNotificationProfilesIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.notification_profiles>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.notification_profiles>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.notification_profiles>[0],
  options?: Parameters<ReturnType<typeof client.notification_profiles>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.notification_profiles>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getNotificationProfilesIdQueryKey>
  >({
    queryKey: getNotificationProfilesIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .notification_profiles(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createNotificationProfilesId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.notification_profiles>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.notification_profiles>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.notification_profiles>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.notification_profiles>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getNotificationProfilesIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.notification_profiles>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getNotificationProfilesIdQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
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
>(params: Parameters<typeof client.notification_profiles>[0]) {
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
      const { data, error } = await client.notification_profiles(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createDeleteNotificationProfilesId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.notification_profiles>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.notification_profiles>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getDeleteNotificationProfilesIdMutationOptions<
      TError,
      TOnMutateResult
    >(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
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
>(params: Parameters<typeof client.notification_profiles>[0]) {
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
      const { data, error } = await client.notification_profiles(params).patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPatchNotificationProfilesId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.notification_profiles>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.notification_profiles>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPatchNotificationProfilesIdMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getNotificationSettingsQueryKey(
  options?: Parameters<typeof client.notification_settings.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['notification_settings', '/notification_settings', keyArgs] as const
}

export function getNotificationSettingsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.notification_settings.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.notification_settings.get>>['error'], null>,
>(options?: Parameters<typeof client.notification_settings.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.notification_settings.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getNotificationSettingsQueryKey>
  >({
    queryKey: getNotificationSettingsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.notification_settings.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createNotificationSettings<
  TData = Extract<
    Awaited<ReturnType<typeof client.notification_settings.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.notification_settings.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<typeof client.notification_settings.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getNotificationSettingsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.notification_settings.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getNotificationSettingsQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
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

export function createPostNotificationSettings<
  TError = Exclude<Awaited<ReturnType<typeof client.notification_settings.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostNotificationSettingsMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getNotificationSettingsIdQueryKey(
  params: Parameters<typeof client.notification_settings>[0],
) {
  return ['notification_settings', '/notification_settings/{id}', params] as const
}

export function getNotificationSettingsIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.notification_settings>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.notification_settings>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.notification_settings>[0],
  options?: Parameters<ReturnType<typeof client.notification_settings>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.notification_settings>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getNotificationSettingsIdQueryKey>
  >({
    queryKey: getNotificationSettingsIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .notification_settings(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createNotificationSettingsId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.notification_settings>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.notification_settings>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.notification_settings>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.notification_settings>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getNotificationSettingsIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.notification_settings>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getNotificationSettingsIdQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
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
>(params: Parameters<typeof client.notification_settings>[0]) {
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
      const { data, error } = await client.notification_settings(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createDeleteNotificationSettingsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.notification_settings>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.notification_settings>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getDeleteNotificationSettingsIdMutationOptions<
      TError,
      TOnMutateResult
    >(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getNumberBlockOrdersQueryKey(
  options?: Parameters<typeof client.number_block_orders.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['number_block_orders', '/number_block_orders', keyArgs] as const
}

export function getNumberBlockOrdersQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.number_block_orders.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.number_block_orders.get>>['error'], null>,
>(options?: Parameters<typeof client.number_block_orders.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.number_block_orders.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getNumberBlockOrdersQueryKey>
  >({
    queryKey: getNumberBlockOrdersQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.number_block_orders.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createNumberBlockOrders<
  TData = Extract<
    Awaited<ReturnType<typeof client.number_block_orders.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.number_block_orders.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<typeof client.number_block_orders.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getNumberBlockOrdersQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.number_block_orders.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getNumberBlockOrdersQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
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

export function createPostNumberBlockOrders<
  TError = Exclude<Awaited<ReturnType<typeof client.number_block_orders.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostNumberBlockOrdersMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getNumberBlockOrdersNumberBlockOrderIdQueryKey(
  params: Parameters<typeof client.number_block_orders>[0],
) {
  return ['number_block_orders', '/number_block_orders/{number_block_order_id}', params] as const
}

export function getNumberBlockOrdersNumberBlockOrderIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.number_block_orders>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.number_block_orders>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.number_block_orders>[0],
  options?: Parameters<ReturnType<typeof client.number_block_orders>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.number_block_orders>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getNumberBlockOrdersNumberBlockOrderIdQueryKey>
  >({
    queryKey: getNumberBlockOrdersNumberBlockOrderIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .number_block_orders(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createNumberBlockOrdersNumberBlockOrderId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.number_block_orders>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.number_block_orders>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.number_block_orders>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.number_block_orders>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getNumberBlockOrdersNumberBlockOrderIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.number_block_orders>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getNumberBlockOrdersNumberBlockOrderIdQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getNumberLookupPhoneNumberQueryKey(
  params: Parameters<typeof client.number_lookup>[0],
  options?: Parameters<ReturnType<typeof client.number_lookup>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['number_lookup', '/number_lookup/{phone_number}', params, keyArgs] as const
}

export function getNumberLookupPhoneNumberQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.number_lookup>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.number_lookup>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.number_lookup>[0],
  options?: Parameters<ReturnType<typeof client.number_lookup>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.number_lookup>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getNumberLookupPhoneNumberQueryKey>
  >({
    queryKey: getNumberLookupPhoneNumberQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .number_lookup(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createNumberLookupPhoneNumber<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.number_lookup>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.number_lookup>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.number_lookup>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.number_lookup>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getNumberLookupPhoneNumberQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.number_lookup>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getNumberLookupPhoneNumberQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getNumberOrderDocumentsQueryKey(
  options?: Parameters<typeof client.number_order_documents.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['number_order_documents', '/number_order_documents', keyArgs] as const
}

export function getNumberOrderDocumentsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.number_order_documents.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.number_order_documents.get>>['error'], null>,
>(options?: Parameters<typeof client.number_order_documents.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.number_order_documents.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getNumberOrderDocumentsQueryKey>
  >({
    queryKey: getNumberOrderDocumentsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.number_order_documents.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createNumberOrderDocuments<
  TData = Extract<
    Awaited<ReturnType<typeof client.number_order_documents.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.number_order_documents.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<typeof client.number_order_documents.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getNumberOrderDocumentsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.number_order_documents.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getNumberOrderDocumentsQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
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

export function createPostNumberOrderDocuments<
  TError = Exclude<Awaited<ReturnType<typeof client.number_order_documents.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostNumberOrderDocumentsMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getNumberOrderDocumentsNumberOrderDocumentIdQueryKey(
  params: Parameters<typeof client.number_order_documents>[0],
) {
  return [
    'number_order_documents',
    '/number_order_documents/{number_order_document_id}',
    params,
  ] as const
}

export function getNumberOrderDocumentsNumberOrderDocumentIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.number_order_documents>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.number_order_documents>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.number_order_documents>[0],
  options?: Parameters<ReturnType<typeof client.number_order_documents>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.number_order_documents>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getNumberOrderDocumentsNumberOrderDocumentIdQueryKey>
  >({
    queryKey: getNumberOrderDocumentsNumberOrderDocumentIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .number_order_documents(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createNumberOrderDocumentsNumberOrderDocumentId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.number_order_documents>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.number_order_documents>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.number_order_documents>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.number_order_documents>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getNumberOrderDocumentsNumberOrderDocumentIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.number_order_documents>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getNumberOrderDocumentsNumberOrderDocumentIdQueryOptions<TData, TError>(
        params(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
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
>(params: Parameters<typeof client.number_order_documents>[0]) {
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
      const { data, error } = await client.number_order_documents(params).patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPatchNumberOrderDocumentsNumberOrderDocumentId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.number_order_documents>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.number_order_documents>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPatchNumberOrderDocumentsNumberOrderDocumentIdMutationOptions<
      TError,
      TOnMutateResult
    >(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getNumberOrderPhoneNumbersQueryKey() {
  return ['number_order_phone_numbers', '/number_order_phone_numbers'] as const
}

export function getNumberOrderPhoneNumbersQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.number_order_phone_numbers.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.number_order_phone_numbers.get>>['error'],
    null
  >,
>(options?: Parameters<typeof client.number_order_phone_numbers.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.number_order_phone_numbers.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getNumberOrderPhoneNumbersQueryKey>
  >({
    queryKey: getNumberOrderPhoneNumbersQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.number_order_phone_numbers.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createNumberOrderPhoneNumbers<
  TData = Extract<
    Awaited<ReturnType<typeof client.number_order_phone_numbers.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.number_order_phone_numbers.get>>['error'],
    null
  >,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<typeof client.number_order_phone_numbers.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getNumberOrderPhoneNumbersQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.number_order_phone_numbers.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getNumberOrderPhoneNumbersQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getNumberOrderPhoneNumbersNumberOrderPhoneNumberIdQueryKey(
  params: Parameters<typeof client.number_order_phone_numbers>[0],
) {
  return [
    'number_order_phone_numbers',
    '/number_order_phone_numbers/{number_order_phone_number_id}',
    params,
  ] as const
}

export function getNumberOrderPhoneNumbersNumberOrderPhoneNumberIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.number_order_phone_numbers>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.number_order_phone_numbers>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.number_order_phone_numbers>[0],
  options?: Parameters<ReturnType<typeof client.number_order_phone_numbers>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.number_order_phone_numbers>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getNumberOrderPhoneNumbersNumberOrderPhoneNumberIdQueryKey>
  >({
    queryKey: getNumberOrderPhoneNumbersNumberOrderPhoneNumberIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .number_order_phone_numbers(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createNumberOrderPhoneNumbersNumberOrderPhoneNumberId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.number_order_phone_numbers>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.number_order_phone_numbers>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.number_order_phone_numbers>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.number_order_phone_numbers>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getNumberOrderPhoneNumbersNumberOrderPhoneNumberIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.number_order_phone_numbers>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getNumberOrderPhoneNumbersNumberOrderPhoneNumberIdQueryOptions<TData, TError>(
        params(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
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
>(params: Parameters<typeof client.number_order_phone_numbers>[0]) {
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
      const { data, error } = await client.number_order_phone_numbers(params).patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPatchNumberOrderPhoneNumbersNumberOrderPhoneNumberId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.number_order_phone_numbers>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.number_order_phone_numbers>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPatchNumberOrderPhoneNumbersNumberOrderPhoneNumberIdMutationOptions<
      TError,
      TOnMutateResult
    >(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getNumberOrdersQueryKey(options?: Parameters<typeof client.number_orders.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['number_orders', '/number_orders', keyArgs] as const
}

export function getNumberOrdersQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.number_orders.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.number_orders.get>>['error'], null>,
>(options?: Parameters<typeof client.number_orders.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.number_orders.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getNumberOrdersQueryKey>
  >({
    queryKey: getNumberOrdersQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.number_orders.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createNumberOrders<
  TData = Extract<Awaited<ReturnType<typeof client.number_orders.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.number_orders.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.number_orders.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getNumberOrdersQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.number_orders.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getNumberOrdersQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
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

export function createPostNumberOrders<
  TError = Exclude<Awaited<ReturnType<typeof client.number_orders.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<Awaited<ReturnType<typeof client.number_orders.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.number_orders.post>[0]
            options?: Parameters<typeof client.number_orders.post>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostNumberOrdersMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getNumberOrdersNumberOrderIdQueryKey(
  params: Parameters<typeof client.number_orders>[0],
) {
  return ['number_orders', '/number_orders/{number_order_id}', params] as const
}

export function getNumberOrdersNumberOrderIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.number_orders>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.number_orders>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.number_orders>[0],
  options?: Parameters<ReturnType<typeof client.number_orders>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.number_orders>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getNumberOrdersNumberOrderIdQueryKey>
  >({
    queryKey: getNumberOrdersNumberOrderIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .number_orders(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createNumberOrdersNumberOrderId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.number_orders>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.number_orders>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.number_orders>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.number_orders>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getNumberOrdersNumberOrderIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.number_orders>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getNumberOrdersNumberOrderIdQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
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
>(params: Parameters<typeof client.number_orders>[0]) {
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
      const { data, error } = await client.number_orders(params).patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPatchNumberOrdersNumberOrderId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.number_orders>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.number_orders>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPatchNumberOrdersNumberOrderIdMutationOptions<
      TError,
      TOnMutateResult
    >(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getNumberReservationsQueryKey(
  options?: Parameters<typeof client.number_reservations.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['number_reservations', '/number_reservations', keyArgs] as const
}

export function getNumberReservationsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.number_reservations.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.number_reservations.get>>['error'], null>,
>(options?: Parameters<typeof client.number_reservations.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.number_reservations.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getNumberReservationsQueryKey>
  >({
    queryKey: getNumberReservationsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.number_reservations.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createNumberReservations<
  TData = Extract<
    Awaited<ReturnType<typeof client.number_reservations.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.number_reservations.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<typeof client.number_reservations.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getNumberReservationsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.number_reservations.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getNumberReservationsQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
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

export function createPostNumberReservations<
  TError = Exclude<Awaited<ReturnType<typeof client.number_reservations.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostNumberReservationsMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getNumberReservationsNumberReservationIdQueryKey(
  params: Parameters<typeof client.number_reservations>[0],
) {
  return ['number_reservations', '/number_reservations/{number_reservation_id}', params] as const
}

export function getNumberReservationsNumberReservationIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.number_reservations>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.number_reservations>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.number_reservations>[0],
  options?: Parameters<ReturnType<typeof client.number_reservations>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.number_reservations>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getNumberReservationsNumberReservationIdQueryKey>
  >({
    queryKey: getNumberReservationsNumberReservationIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .number_reservations(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createNumberReservationsNumberReservationId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.number_reservations>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.number_reservations>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.number_reservations>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.number_reservations>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getNumberReservationsNumberReservationIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.number_reservations>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getNumberReservationsNumberReservationIdQueryOptions<TData, TError>(
        params(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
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
>(params: Parameters<typeof client.number_reservations>[0]) {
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
        .number_reservations(params)
        .actions.extend.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostNumberReservationsNumberReservationIdActionsExtend<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.number_reservations>['actions']['extend']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.number_reservations>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults =
      getPostNumberReservationsNumberReservationIdActionsExtendMutationOptions<
        TError,
        TOnMutateResult
      >(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getOtaUpdatesQueryKey(options?: Parameters<typeof client.ota_updates.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['ota_updates', '/ota_updates', keyArgs] as const
}

export function getOtaUpdatesQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.ota_updates.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.ota_updates.get>>['error'], null>,
>(options?: Parameters<typeof client.ota_updates.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.ota_updates.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getOtaUpdatesQueryKey>
  >({
    queryKey: getOtaUpdatesQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.ota_updates.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createOtaUpdates<
  TData = Extract<Awaited<ReturnType<typeof client.ota_updates.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.ota_updates.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.ota_updates.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getOtaUpdatesQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.ota_updates.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getOtaUpdatesQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getOtaUpdatesIdQueryKey(params: Parameters<typeof client.ota_updates>[0]) {
  return ['ota_updates', '/ota_updates/{id}', params] as const
}

export function getOtaUpdatesIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.ota_updates>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.ota_updates>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.ota_updates>[0],
  options?: Parameters<ReturnType<typeof client.ota_updates>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.ota_updates>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getOtaUpdatesIdQueryKey>
  >({
    queryKey: getOtaUpdatesIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .ota_updates(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createOtaUpdatesId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.ota_updates>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.ota_updates>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.ota_updates>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.ota_updates>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getOtaUpdatesIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.ota_updates>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getOtaUpdatesIdQueryOptions<TData, TError>(params(), clientOptions), ...query }
  }, queryClient)
}

export function getOutboundVoiceProfilesQueryKey(
  options?: Parameters<typeof client.outbound_voice_profiles.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['outbound_voice_profiles', '/outbound_voice_profiles', keyArgs] as const
}

export function getOutboundVoiceProfilesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.outbound_voice_profiles.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.outbound_voice_profiles.get>>['error'], null>,
>(options?: Parameters<typeof client.outbound_voice_profiles.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.outbound_voice_profiles.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getOutboundVoiceProfilesQueryKey>
  >({
    queryKey: getOutboundVoiceProfilesQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.outbound_voice_profiles.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createOutboundVoiceProfiles<
  TData = Extract<
    Awaited<ReturnType<typeof client.outbound_voice_profiles.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.outbound_voice_profiles.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<typeof client.outbound_voice_profiles.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getOutboundVoiceProfilesQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.outbound_voice_profiles.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getOutboundVoiceProfilesQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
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

export function createPostOutboundVoiceProfiles<
  TError = Exclude<Awaited<ReturnType<typeof client.outbound_voice_profiles.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostOutboundVoiceProfilesMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getOutboundVoiceProfilesIdQueryKey(
  params: Parameters<typeof client.outbound_voice_profiles>[0],
) {
  return ['outbound_voice_profiles', '/outbound_voice_profiles/{id}', params] as const
}

export function getOutboundVoiceProfilesIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.outbound_voice_profiles>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.outbound_voice_profiles>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.outbound_voice_profiles>[0],
  options?: Parameters<ReturnType<typeof client.outbound_voice_profiles>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.outbound_voice_profiles>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getOutboundVoiceProfilesIdQueryKey>
  >({
    queryKey: getOutboundVoiceProfilesIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .outbound_voice_profiles(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createOutboundVoiceProfilesId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.outbound_voice_profiles>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.outbound_voice_profiles>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.outbound_voice_profiles>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.outbound_voice_profiles>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getOutboundVoiceProfilesIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.outbound_voice_profiles>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getOutboundVoiceProfilesIdQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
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
>(params: Parameters<typeof client.outbound_voice_profiles>[0]) {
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
      const { data, error } = await client.outbound_voice_profiles(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createDeleteOutboundVoiceProfilesId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.outbound_voice_profiles>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.outbound_voice_profiles>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getDeleteOutboundVoiceProfilesIdMutationOptions<
      TError,
      TOnMutateResult
    >(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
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
>(params: Parameters<typeof client.outbound_voice_profiles>[0]) {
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
      const { data, error } = await client.outbound_voice_profiles(params).patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPatchOutboundVoiceProfilesId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.outbound_voice_profiles>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.outbound_voice_profiles>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPatchOutboundVoiceProfilesIdMutationOptions<
      TError,
      TOnMutateResult
    >(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPhoneNumberBlocksJobsQueryKey(
  options?: Parameters<typeof client.phone_number_blocks.jobs.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['phone_number_blocks', '/phone_number_blocks/jobs', keyArgs] as const
}

export function getPhoneNumberBlocksJobsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.phone_number_blocks.jobs.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.phone_number_blocks.jobs.get>>['error'], null>,
>(options?: Parameters<typeof client.phone_number_blocks.jobs.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.phone_number_blocks.jobs.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getPhoneNumberBlocksJobsQueryKey>
  >({
    queryKey: getPhoneNumberBlocksJobsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.phone_number_blocks.jobs.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createPhoneNumberBlocksJobs<
  TData = Extract<
    Awaited<ReturnType<typeof client.phone_number_blocks.jobs.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.phone_number_blocks.jobs.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<typeof client.phone_number_blocks.jobs.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getPhoneNumberBlocksJobsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.phone_number_blocks.jobs.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getPhoneNumberBlocksJobsQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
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

export function createPostPhoneNumberBlocksJobsDeletePhoneNumberBlock<
  TError = Exclude<
    Awaited<
      ReturnType<typeof client.phone_number_blocks.jobs.delete_phone_number_block.post>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostPhoneNumberBlocksJobsDeletePhoneNumberBlockMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPhoneNumberBlocksJobsIdQueryKey(
  params: Parameters<typeof client.phone_number_blocks.jobs>[0],
) {
  return ['phone_number_blocks', '/phone_number_blocks/jobs/{id}', params] as const
}

export function getPhoneNumberBlocksJobsIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.phone_number_blocks.jobs>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.phone_number_blocks.jobs>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.phone_number_blocks.jobs>[0],
  options?: Parameters<ReturnType<typeof client.phone_number_blocks.jobs>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.phone_number_blocks.jobs>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getPhoneNumberBlocksJobsIdQueryKey>
  >({
    queryKey: getPhoneNumberBlocksJobsIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.phone_number_blocks
        .jobs(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createPhoneNumberBlocksJobsId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.phone_number_blocks.jobs>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.phone_number_blocks.jobs>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.phone_number_blocks.jobs>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.phone_number_blocks.jobs>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getPhoneNumberBlocksJobsIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.phone_number_blocks.jobs>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getPhoneNumberBlocksJobsIdQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getPhoneNumbersQueryKey(options?: Parameters<typeof client.phone_numbers.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['phone_numbers', '/phone_numbers', keyArgs] as const
}

export function getPhoneNumbersQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.phone_numbers.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.phone_numbers.get>>['error'], null>,
>(options?: Parameters<typeof client.phone_numbers.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.phone_numbers.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getPhoneNumbersQueryKey>
  >({
    queryKey: getPhoneNumbersQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.phone_numbers.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createPhoneNumbers<
  TData = Extract<Awaited<ReturnType<typeof client.phone_numbers.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.phone_numbers.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.phone_numbers.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getPhoneNumbersQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.phone_numbers.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getPhoneNumbersQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getPhoneNumbersCsvDownloadsQueryKey(
  options?: Parameters<typeof client.phone_numbers.csv_downloads.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['phone_numbers', '/phone_numbers/csv_downloads', keyArgs] as const
}

export function getPhoneNumbersCsvDownloadsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.phone_numbers.csv_downloads.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.phone_numbers.csv_downloads.get>>['error'],
    null
  >,
>(options?: Parameters<typeof client.phone_numbers.csv_downloads.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.phone_numbers.csv_downloads.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getPhoneNumbersCsvDownloadsQueryKey>
  >({
    queryKey: getPhoneNumbersCsvDownloadsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.phone_numbers.csv_downloads.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createPhoneNumbersCsvDownloads<
  TData = Extract<
    Awaited<ReturnType<typeof client.phone_numbers.csv_downloads.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.phone_numbers.csv_downloads.get>>['error'],
    null
  >,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<typeof client.phone_numbers.csv_downloads.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getPhoneNumbersCsvDownloadsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.phone_numbers.csv_downloads.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getPhoneNumbersCsvDownloadsQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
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

export function createPostPhoneNumbersCsvDownloads<
  TError = Exclude<
    Awaited<ReturnType<typeof client.phone_numbers.csv_downloads.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostPhoneNumbersCsvDownloadsMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPhoneNumbersCsvDownloadsIdQueryKey(
  params: Parameters<typeof client.phone_numbers.csv_downloads>[0],
) {
  return ['phone_numbers', '/phone_numbers/csv_downloads/{id}', params] as const
}

export function getPhoneNumbersCsvDownloadsIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.phone_numbers.csv_downloads>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.phone_numbers.csv_downloads>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.phone_numbers.csv_downloads>[0],
  options?: Parameters<ReturnType<typeof client.phone_numbers.csv_downloads>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.phone_numbers.csv_downloads>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getPhoneNumbersCsvDownloadsIdQueryKey>
  >({
    queryKey: getPhoneNumbersCsvDownloadsIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.phone_numbers
        .csv_downloads(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createPhoneNumbersCsvDownloadsId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.phone_numbers.csv_downloads>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.phone_numbers.csv_downloads>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.phone_numbers.csv_downloads>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.phone_numbers.csv_downloads>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getPhoneNumbersCsvDownloadsIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.phone_numbers.csv_downloads>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getPhoneNumbersCsvDownloadsIdQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getPhoneNumbersInboundChannelsQueryKey() {
  return ['phone_numbers', '/phone_numbers/inbound_channels'] as const
}

export function getPhoneNumbersInboundChannelsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.phone_numbers.inbound_channels.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.phone_numbers.inbound_channels.get>>['error'],
    null
  >,
>(options?: Parameters<typeof client.phone_numbers.inbound_channels.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.phone_numbers.inbound_channels.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getPhoneNumbersInboundChannelsQueryKey>
  >({
    queryKey: getPhoneNumbersInboundChannelsQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.phone_numbers.inbound_channels.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createPhoneNumbersInboundChannels<
  TData = Extract<
    Awaited<ReturnType<typeof client.phone_numbers.inbound_channels.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.phone_numbers.inbound_channels.get>>['error'],
    null
  >,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<typeof client.phone_numbers.inbound_channels.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getPhoneNumbersInboundChannelsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.phone_numbers.inbound_channels.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getPhoneNumbersInboundChannelsQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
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

export function createPatchPhoneNumbersInboundChannels<
  TError = Exclude<
    Awaited<ReturnType<typeof client.phone_numbers.inbound_channels.patch>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPatchPhoneNumbersInboundChannelsMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPhoneNumbersJobsQueryKey(
  options?: Parameters<typeof client.phone_numbers.jobs.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['phone_numbers', '/phone_numbers/jobs', keyArgs] as const
}

export function getPhoneNumbersJobsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.phone_numbers.jobs.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.phone_numbers.jobs.get>>['error'], null>,
>(options?: Parameters<typeof client.phone_numbers.jobs.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.phone_numbers.jobs.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getPhoneNumbersJobsQueryKey>
  >({
    queryKey: getPhoneNumbersJobsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.phone_numbers.jobs.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createPhoneNumbersJobs<
  TData = Extract<
    Awaited<ReturnType<typeof client.phone_numbers.jobs.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.phone_numbers.jobs.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<typeof client.phone_numbers.jobs.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getPhoneNumbersJobsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.phone_numbers.jobs.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getPhoneNumbersJobsQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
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

export function createPostPhoneNumbersJobsDeletePhoneNumbers<
  TError = Exclude<
    Awaited<ReturnType<typeof client.phone_numbers.jobs.delete_phone_numbers.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostPhoneNumbersJobsDeletePhoneNumbersMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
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

export function createPostPhoneNumbersJobsUpdateEmergencySettings<
  TError = Exclude<
    Awaited<ReturnType<typeof client.phone_numbers.jobs.update_emergency_settings.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostPhoneNumbersJobsUpdateEmergencySettingsMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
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

export function createPostPhoneNumbersJobsUpdatePhoneNumbers<
  TError = Exclude<
    Awaited<ReturnType<typeof client.phone_numbers.jobs.update_phone_numbers.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostPhoneNumbersJobsUpdatePhoneNumbersMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPhoneNumbersJobsIdQueryKey(
  params: Parameters<typeof client.phone_numbers.jobs>[0],
) {
  return ['phone_numbers', '/phone_numbers/jobs/{id}', params] as const
}

export function getPhoneNumbersJobsIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.phone_numbers.jobs>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.phone_numbers.jobs>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.phone_numbers.jobs>[0],
  options?: Parameters<ReturnType<typeof client.phone_numbers.jobs>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.phone_numbers.jobs>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getPhoneNumbersJobsIdQueryKey>
  >({
    queryKey: getPhoneNumbersJobsIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.phone_numbers
        .jobs(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createPhoneNumbersJobsId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.phone_numbers.jobs>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.phone_numbers.jobs>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.phone_numbers.jobs>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.phone_numbers.jobs>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getPhoneNumbersJobsIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.phone_numbers.jobs>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getPhoneNumbersJobsIdQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getPhoneNumbersMessagingQueryKey(
  options?: Parameters<typeof client.phone_numbers.messaging.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['phone_numbers', '/phone_numbers/messaging', keyArgs] as const
}

export function getPhoneNumbersMessagingQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.phone_numbers.messaging.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.phone_numbers.messaging.get>>['error'], null>,
>(options?: Parameters<typeof client.phone_numbers.messaging.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.phone_numbers.messaging.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getPhoneNumbersMessagingQueryKey>
  >({
    queryKey: getPhoneNumbersMessagingQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.phone_numbers.messaging.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createPhoneNumbersMessaging<
  TData = Extract<
    Awaited<ReturnType<typeof client.phone_numbers.messaging.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.phone_numbers.messaging.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<typeof client.phone_numbers.messaging.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getPhoneNumbersMessagingQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.phone_numbers.messaging.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getPhoneNumbersMessagingQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getPhoneNumbersVoiceQueryKey(
  options?: Parameters<typeof client.phone_numbers.voice.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['phone_numbers', '/phone_numbers/voice', keyArgs] as const
}

export function getPhoneNumbersVoiceQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.phone_numbers.voice.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.phone_numbers.voice.get>>['error'], null>,
>(options?: Parameters<typeof client.phone_numbers.voice.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.phone_numbers.voice.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getPhoneNumbersVoiceQueryKey>
  >({
    queryKey: getPhoneNumbersVoiceQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.phone_numbers.voice.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createPhoneNumbersVoice<
  TData = Extract<
    Awaited<ReturnType<typeof client.phone_numbers.voice.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.phone_numbers.voice.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<typeof client.phone_numbers.voice.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getPhoneNumbersVoiceQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.phone_numbers.voice.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getPhoneNumbersVoiceQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getPhoneNumbersIdQueryKey(params: Parameters<typeof client.phone_numbers>[0]) {
  return ['phone_numbers', '/phone_numbers/{id}', params] as const
}

export function getPhoneNumbersIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.phone_numbers>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.phone_numbers>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.phone_numbers>[0],
  options?: Parameters<ReturnType<typeof client.phone_numbers>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.phone_numbers>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getPhoneNumbersIdQueryKey>
  >({
    queryKey: getPhoneNumbersIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .phone_numbers(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createPhoneNumbersId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.phone_numbers>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.phone_numbers>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.phone_numbers>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.phone_numbers>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getPhoneNumbersIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.phone_numbers>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getPhoneNumbersIdQueryOptions<TData, TError>(params(), clientOptions), ...query }
  }, queryClient)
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
>(params: Parameters<typeof client.phone_numbers>[0]) {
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
      const { data, error } = await client.phone_numbers(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createDeletePhoneNumbersId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.phone_numbers>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.phone_numbers>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getDeletePhoneNumbersIdMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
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
>(params: Parameters<typeof client.phone_numbers>[0]) {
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
      const { data, error } = await client.phone_numbers(params).patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPatchPhoneNumbersId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.phone_numbers>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.phone_numbers>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPatchPhoneNumbersIdMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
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
>(params: Parameters<typeof client.phone_numbers>[0]) {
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
        .phone_numbers(params)
        .actions.enable_emergency.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostPhoneNumbersIdActionsEnableEmergency<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.phone_numbers>['actions']['enable_emergency']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.phone_numbers>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostPhoneNumbersIdActionsEnableEmergencyMutationOptions<
      TError,
      TOnMutateResult
    >(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPhoneNumbersIdMessagingQueryKey(
  params: Parameters<typeof client.phone_numbers>[0],
) {
  return ['phone_numbers', '/phone_numbers/{id}/messaging', params] as const
}

export function getPhoneNumbersIdMessagingQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.phone_numbers>['messaging']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.phone_numbers>['messaging']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.phone_numbers>[0],
  options?: Parameters<ReturnType<typeof client.phone_numbers>['messaging']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.phone_numbers>['messaging']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getPhoneNumbersIdMessagingQueryKey>
  >({
    queryKey: getPhoneNumbersIdMessagingQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .phone_numbers(params)
        .messaging.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createPhoneNumbersIdMessaging<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.phone_numbers>['messaging']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.phone_numbers>['messaging']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.phone_numbers>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.phone_numbers>['messaging']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getPhoneNumbersIdMessagingQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.phone_numbers>['messaging']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getPhoneNumbersIdMessagingQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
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
>(params: Parameters<typeof client.phone_numbers>[0]) {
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
      const { data, error } = await client.phone_numbers(params).messaging.patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPatchPhoneNumbersIdMessaging<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.phone_numbers>['messaging']['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.phone_numbers>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPatchPhoneNumbersIdMessagingMutationOptions<
      TError,
      TOnMutateResult
    >(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPhoneNumbersIdVoiceQueryKey(params: Parameters<typeof client.phone_numbers>[0]) {
  return ['phone_numbers', '/phone_numbers/{id}/voice', params] as const
}

export function getPhoneNumbersIdVoiceQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.phone_numbers>['voice']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.phone_numbers>['voice']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.phone_numbers>[0],
  options?: Parameters<ReturnType<typeof client.phone_numbers>['voice']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.phone_numbers>['voice']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getPhoneNumbersIdVoiceQueryKey>
  >({
    queryKey: getPhoneNumbersIdVoiceQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .phone_numbers(params)
        .voice.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createPhoneNumbersIdVoice<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.phone_numbers>['voice']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.phone_numbers>['voice']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.phone_numbers>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.phone_numbers>['voice']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getPhoneNumbersIdVoiceQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.phone_numbers>['voice']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getPhoneNumbersIdVoiceQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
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
>(params: Parameters<typeof client.phone_numbers>[0]) {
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
      const { data, error } = await client.phone_numbers(params).voice.patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPatchPhoneNumbersIdVoice<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.phone_numbers>['voice']['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.phone_numbers>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPatchPhoneNumbersIdVoiceMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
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

export function createPostPortabilityChecks<
  TError = Exclude<Awaited<ReturnType<typeof client.portability_checks.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostPortabilityChecksMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPortingOrdersQueryKey(
  options?: Parameters<typeof client.porting_orders.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['porting_orders', '/porting_orders', keyArgs] as const
}

export function getPortingOrdersQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.porting_orders.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.porting_orders.get>>['error'], null>,
>(options?: Parameters<typeof client.porting_orders.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.porting_orders.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getPortingOrdersQueryKey>
  >({
    queryKey: getPortingOrdersQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.porting_orders.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createPortingOrders<
  TData = Extract<Awaited<ReturnType<typeof client.porting_orders.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.porting_orders.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.porting_orders.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getPortingOrdersQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.porting_orders.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getPortingOrdersQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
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

export function createPostPortingOrders<
  TError = Exclude<Awaited<ReturnType<typeof client.porting_orders.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<Awaited<ReturnType<typeof client.porting_orders.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.porting_orders.post>[0]
            options?: Parameters<typeof client.porting_orders.post>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostPortingOrdersMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPortingOrdersExceptionTypesQueryKey() {
  return ['porting_orders', '/porting_orders/exception_types'] as const
}

export function getPortingOrdersExceptionTypesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.porting_orders.exception_types.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.porting_orders.exception_types.get>>['error'],
    null
  >,
>(options?: Parameters<typeof client.porting_orders.exception_types.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.porting_orders.exception_types.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getPortingOrdersExceptionTypesQueryKey>
  >({
    queryKey: getPortingOrdersExceptionTypesQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.porting_orders.exception_types.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createPortingOrdersExceptionTypes<
  TData = Extract<
    Awaited<ReturnType<typeof client.porting_orders.exception_types.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.porting_orders.exception_types.get>>['error'],
    null
  >,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<typeof client.porting_orders.exception_types.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getPortingOrdersExceptionTypesQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.porting_orders.exception_types.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getPortingOrdersExceptionTypesQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getPortingOrdersIdQueryKey(
  params: Parameters<typeof client.porting_orders>[0],
  options?: Parameters<ReturnType<typeof client.porting_orders>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['porting_orders', '/porting_orders/{id}', params, keyArgs] as const
}

export function getPortingOrdersIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.porting_orders>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.porting_orders>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.porting_orders>[0],
  options?: Parameters<ReturnType<typeof client.porting_orders>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.porting_orders>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getPortingOrdersIdQueryKey>
  >({
    queryKey: getPortingOrdersIdQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .porting_orders(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createPortingOrdersId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.porting_orders>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.porting_orders>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.porting_orders>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.porting_orders>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getPortingOrdersIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.porting_orders>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getPortingOrdersIdQueryOptions<TData, TError>(params(), clientOptions), ...query }
  }, queryClient)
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
>(params: Parameters<typeof client.porting_orders>[0]) {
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
      const { data, error } = await client.porting_orders(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createDeletePortingOrdersId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.porting_orders>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.porting_orders>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getDeletePortingOrdersIdMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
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
>(params: Parameters<typeof client.porting_orders>[0]) {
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
      const { data, error } = await client.porting_orders(params).patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPatchPortingOrdersId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.porting_orders>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.porting_orders>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPatchPortingOrdersIdMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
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
>(params: Parameters<typeof client.porting_orders>[0]) {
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
        .porting_orders(params)
        .actions.activate.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostPortingOrdersIdActionsActivate<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.porting_orders>['actions']['activate']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.porting_orders>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostPortingOrdersIdActionsActivateMutationOptions<
      TError,
      TOnMutateResult
    >(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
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
>(params: Parameters<typeof client.porting_orders>[0]) {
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
      const { data, error } = await client.porting_orders(params).actions.cancel.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostPortingOrdersIdActionsCancel<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.porting_orders>['actions']['cancel']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.porting_orders>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostPortingOrdersIdActionsCancelMutationOptions<
      TError,
      TOnMutateResult
    >(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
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
>(params: Parameters<typeof client.porting_orders>[0]) {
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
        .porting_orders(params)
        .actions.confirm.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostPortingOrdersIdActionsConfirm<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.porting_orders>['actions']['confirm']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.porting_orders>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostPortingOrdersIdActionsConfirmMutationOptions<
      TError,
      TOnMutateResult
    >(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPortingOrdersIdActivationJobsQueryKey(
  params: Parameters<typeof client.porting_orders>[0],
  options?: Parameters<ReturnType<typeof client.porting_orders>['activation_jobs']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['porting_orders', '/porting_orders/{id}/activation_jobs', params, keyArgs] as const
}

export function getPortingOrdersIdActivationJobsQueryOptions<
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
  params: Parameters<typeof client.porting_orders>[0],
  options?: Parameters<ReturnType<typeof client.porting_orders>['activation_jobs']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.porting_orders>['activation_jobs']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getPortingOrdersIdActivationJobsQueryKey>
  >({
    queryKey: getPortingOrdersIdActivationJobsQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .porting_orders(params)
        .activation_jobs.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createPortingOrdersIdActivationJobs<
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
  params: () => Parameters<typeof client.porting_orders>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.porting_orders>['activation_jobs']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getPortingOrdersIdActivationJobsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.porting_orders>['activation_jobs']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getPortingOrdersIdActivationJobsQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getPortingOrdersIdActivationJobsActivationJobIdQueryKey(
  params: Parameters<typeof client.porting_orders>[0],
  params2: Parameters<ReturnType<typeof client.porting_orders>['activation_jobs']>[0],
) {
  return [
    'porting_orders',
    '/porting_orders/{id}/activation_jobs/{activationJobId}',
    params,
    params2,
  ] as const
}

export function getPortingOrdersIdActivationJobsActivationJobIdQueryOptions<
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
  params: Parameters<typeof client.porting_orders>[0],
  params2: Parameters<ReturnType<typeof client.porting_orders>['activation_jobs']>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client.porting_orders>['activation_jobs']>['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client.porting_orders>['activation_jobs']>['get']>
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getPortingOrdersIdActivationJobsActivationJobIdQueryKey>
  >({
    queryKey: getPortingOrdersIdActivationJobsActivationJobIdQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .porting_orders(params)
        .activation_jobs(params2)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createPortingOrdersIdActivationJobsActivationJobId<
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
  params: () => Parameters<typeof client.porting_orders>[0],
  params2: () => Parameters<ReturnType<typeof client.porting_orders>['activation_jobs']>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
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
          ReturnType<typeof getPortingOrdersIdActivationJobsActivationJobIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.porting_orders>['activation_jobs']>['get']
    >[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getPortingOrdersIdActivationJobsActivationJobIdQueryOptions<TData, TError>(
        params(),
        params2(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
}

export function getPortingOrdersIdCommentsQueryKey(
  params: Parameters<typeof client.porting_orders>[0],
  options?: Parameters<ReturnType<typeof client.porting_orders>['comments']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['porting_orders', '/porting_orders/{id}/comments', params, keyArgs] as const
}

export function getPortingOrdersIdCommentsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.porting_orders>['comments']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.porting_orders>['comments']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.porting_orders>[0],
  options?: Parameters<ReturnType<typeof client.porting_orders>['comments']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.porting_orders>['comments']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getPortingOrdersIdCommentsQueryKey>
  >({
    queryKey: getPortingOrdersIdCommentsQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .porting_orders(params)
        .comments.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createPortingOrdersIdComments<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.porting_orders>['comments']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.porting_orders>['comments']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.porting_orders>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.porting_orders>['comments']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getPortingOrdersIdCommentsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.porting_orders>['comments']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getPortingOrdersIdCommentsQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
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
>(params: Parameters<typeof client.porting_orders>[0]) {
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
      const { data, error } = await client.porting_orders(params).comments.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostPortingOrdersIdComments<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.porting_orders>['comments']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.porting_orders>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostPortingOrdersIdCommentsMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPortingOrdersIdLoaTemplateQueryKey(
  params: Parameters<typeof client.porting_orders>[0],
) {
  return ['porting_orders', '/porting_orders/{id}/loa_template', params] as const
}

export function getPortingOrdersIdLoaTemplateQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.porting_orders>['loa_template']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.porting_orders>['loa_template']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.porting_orders>[0],
  options?: Parameters<ReturnType<typeof client.porting_orders>['loa_template']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.porting_orders>['loa_template']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getPortingOrdersIdLoaTemplateQueryKey>
  >({
    queryKey: getPortingOrdersIdLoaTemplateQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .porting_orders(params)
        .loa_template.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createPortingOrdersIdLoaTemplate<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.porting_orders>['loa_template']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.porting_orders>['loa_template']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.porting_orders>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.porting_orders>['loa_template']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getPortingOrdersIdLoaTemplateQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.porting_orders>['loa_template']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getPortingOrdersIdLoaTemplateQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getPortingPhoneNumbersQueryKey(
  options?: Parameters<typeof client.porting_phone_numbers.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['porting_phone_numbers', '/porting_phone_numbers', keyArgs] as const
}

export function getPortingPhoneNumbersQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.porting_phone_numbers.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.porting_phone_numbers.get>>['error'], null>,
>(options?: Parameters<typeof client.porting_phone_numbers.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.porting_phone_numbers.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getPortingPhoneNumbersQueryKey>
  >({
    queryKey: getPortingPhoneNumbersQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.porting_phone_numbers.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createPortingPhoneNumbers<
  TData = Extract<
    Awaited<ReturnType<typeof client.porting_phone_numbers.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.porting_phone_numbers.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<typeof client.porting_phone_numbers.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getPortingPhoneNumbersQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.porting_phone_numbers.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getPortingPhoneNumbersQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getPortoutsQueryKey(options?: Parameters<typeof client.portouts.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['portouts', '/portouts', keyArgs] as const
}

export function getPortoutsQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.portouts.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.portouts.get>>['error'], null>,
>(options?: Parameters<typeof client.portouts.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.portouts.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getPortoutsQueryKey>
  >({
    queryKey: getPortoutsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.portouts.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createPortouts<
  TData = Extract<Awaited<ReturnType<typeof client.portouts.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.portouts.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.portouts.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getPortoutsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.portouts.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getPortoutsQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getPortoutsIdQueryKey(params: Parameters<typeof client.portouts>[0]) {
  return ['portouts', '/portouts/{id}', params] as const
}

export function getPortoutsIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.portouts>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.portouts>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.portouts>[0],
  options?: Parameters<ReturnType<typeof client.portouts>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.portouts>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getPortoutsIdQueryKey>
  >({
    queryKey: getPortoutsIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .portouts(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createPortoutsId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.portouts>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.portouts>['get']>>['error'], null>,
>(
  params: () => Parameters<typeof client.portouts>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.portouts>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getPortoutsIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.portouts>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getPortoutsIdQueryOptions<TData, TError>(params(), clientOptions), ...query }
  }, queryClient)
}

export function getPortoutsIdCommentsQueryKey(params: Parameters<typeof client.portouts>[0]) {
  return ['portouts', '/portouts/{id}/comments', params] as const
}

export function getPortoutsIdCommentsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.portouts>['comments']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.portouts>['comments']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.portouts>[0],
  options?: Parameters<ReturnType<typeof client.portouts>['comments']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.portouts>['comments']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getPortoutsIdCommentsQueryKey>
  >({
    queryKey: getPortoutsIdCommentsQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .portouts(params)
        .comments.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createPortoutsIdComments<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.portouts>['comments']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.portouts>['comments']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.portouts>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.portouts>['comments']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getPortoutsIdCommentsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.portouts>['comments']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getPortoutsIdCommentsQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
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
>(params: Parameters<typeof client.portouts>[0]) {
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
      const { data, error } = await client.portouts(params).comments.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostPortoutsIdComments<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.portouts>['comments']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.portouts>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostPortoutsIdCommentsMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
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
  params: Parameters<typeof client.portouts>[0],
  params2: Parameters<ReturnType<typeof client.portouts>>[0],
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
      const { data, error } = await client.portouts(params)(params2).patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPatchPortoutsIdStatus<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.portouts>>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.portouts>[0],
  params2: () => Parameters<ReturnType<typeof client.portouts>>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPatchPortoutsIdStatusMutationOptions<TError, TOnMutateResult>(
      params(),
      params2(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPrivateWirelessGatewaysQueryKey(
  options?: Parameters<typeof client.private_wireless_gateways.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['private_wireless_gateways', '/private_wireless_gateways', keyArgs] as const
}

export function getPrivateWirelessGatewaysQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.private_wireless_gateways.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.private_wireless_gateways.get>>['error'], null>,
>(options?: Parameters<typeof client.private_wireless_gateways.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.private_wireless_gateways.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getPrivateWirelessGatewaysQueryKey>
  >({
    queryKey: getPrivateWirelessGatewaysQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.private_wireless_gateways.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createPrivateWirelessGateways<
  TData = Extract<
    Awaited<ReturnType<typeof client.private_wireless_gateways.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.private_wireless_gateways.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<typeof client.private_wireless_gateways.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getPrivateWirelessGatewaysQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.private_wireless_gateways.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getPrivateWirelessGatewaysQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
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

export function createPostPrivateWirelessGateways<
  TError = Exclude<
    Awaited<ReturnType<typeof client.private_wireless_gateways.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostPrivateWirelessGatewaysMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPrivateWirelessGatewaysIdQueryKey(
  params: Parameters<typeof client.private_wireless_gateways>[0],
) {
  return ['private_wireless_gateways', '/private_wireless_gateways/{id}', params] as const
}

export function getPrivateWirelessGatewaysIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.private_wireless_gateways>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.private_wireless_gateways>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.private_wireless_gateways>[0],
  options?: Parameters<ReturnType<typeof client.private_wireless_gateways>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.private_wireless_gateways>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getPrivateWirelessGatewaysIdQueryKey>
  >({
    queryKey: getPrivateWirelessGatewaysIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .private_wireless_gateways(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createPrivateWirelessGatewaysId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.private_wireless_gateways>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.private_wireless_gateways>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.private_wireless_gateways>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.private_wireless_gateways>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getPrivateWirelessGatewaysIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.private_wireless_gateways>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getPrivateWirelessGatewaysIdQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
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
>(params: Parameters<typeof client.private_wireless_gateways>[0]) {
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
      const { data, error } = await client.private_wireless_gateways(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createDeletePrivateWirelessGatewaysId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.private_wireless_gateways>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.private_wireless_gateways>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getDeletePrivateWirelessGatewaysIdMutationOptions<
      TError,
      TOnMutateResult
    >(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getQueuesQueueNameQueryKey(params: Parameters<typeof client.queues>[0]) {
  return ['queues', '/queues/{queue_name}', params] as const
}

export function getQueuesQueueNameQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.queues>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.queues>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.queues>[0],
  options?: Parameters<ReturnType<typeof client.queues>['get']>[0],
) {
  return queryOptions<
    Extract<Awaited<ReturnType<ReturnType<typeof client.queues>['get']>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getQueuesQueueNameQueryKey>
  >({
    queryKey: getQueuesQueueNameQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .queues(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createQueuesQueueName<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.queues>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.queues>['get']>>['error'], null>,
>(
  params: () => Parameters<typeof client.queues>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.queues>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getQueuesQueueNameQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.queues>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getQueuesQueueNameQueryOptions<TData, TError>(params(), clientOptions), ...query }
  }, queryClient)
}

export function getQueuesQueueNameCallsQueryKey(
  params: Parameters<typeof client.queues>[0],
  options?: Parameters<ReturnType<typeof client.queues>['calls']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['queues', '/queues/{queue_name}/calls', params, keyArgs] as const
}

export function getQueuesQueueNameCallsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.queues>['calls']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.queues>['calls']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.queues>[0],
  options?: Parameters<ReturnType<typeof client.queues>['calls']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.queues>['calls']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getQueuesQueueNameCallsQueryKey>
  >({
    queryKey: getQueuesQueueNameCallsQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .queues(params)
        .calls.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createQueuesQueueNameCalls<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.queues>['calls']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.queues>['calls']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.queues>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.queues>['calls']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getQueuesQueueNameCallsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.queues>['calls']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getQueuesQueueNameCallsQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getQueuesQueueNameCallsCallControlIdQueryKey(
  params: Parameters<typeof client.queues>[0],
  params2: Parameters<ReturnType<typeof client.queues>['calls']>[0],
) {
  return ['queues', '/queues/{queue_name}/calls/{call_control_id}', params, params2] as const
}

export function getQueuesQueueNameCallsCallControlIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.queues>['calls']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.queues>['calls']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.queues>[0],
  params2: Parameters<ReturnType<typeof client.queues>['calls']>[0],
  options?: Parameters<ReturnType<ReturnType<typeof client.queues>['calls']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.queues>['calls']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getQueuesQueueNameCallsCallControlIdQueryKey>
  >({
    queryKey: getQueuesQueueNameCallsCallControlIdQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .queues(params)
        .calls(params2)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createQueuesQueueNameCallsCallControlId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.queues>['calls']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.queues>['calls']>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.queues>[0],
  params2: () => Parameters<ReturnType<typeof client.queues>['calls']>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.queues>['calls']>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getQueuesQueueNameCallsCallControlIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.queues>['calls']>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getQueuesQueueNameCallsCallControlIdQueryOptions<TData, TError>(
        params(),
        params2(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
}

export function getRecordingsQueryKey(options?: Parameters<typeof client.recordings.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['recordings', '/recordings', keyArgs] as const
}

export function getRecordingsQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.recordings.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.recordings.get>>['error'], null>,
>(options?: Parameters<typeof client.recordings.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.recordings.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getRecordingsQueryKey>
  >({
    queryKey: getRecordingsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.recordings.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createRecordings<
  TData = Extract<Awaited<ReturnType<typeof client.recordings.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.recordings.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.recordings.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getRecordingsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.recordings.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getRecordingsQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getRecordingsIdQueryKey(params: Parameters<typeof client.recordings>[0]) {
  return ['recordings', '/recordings/{id}', params] as const
}

export function getRecordingsIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.recordings>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.recordings>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.recordings>[0],
  options?: Parameters<ReturnType<typeof client.recordings>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.recordings>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getRecordingsIdQueryKey>
  >({
    queryKey: getRecordingsIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .recordings(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createRecordingsId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.recordings>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.recordings>['get']>>['error'], null>,
>(
  params: () => Parameters<typeof client.recordings>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.recordings>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getRecordingsIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.recordings>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getRecordingsIdQueryOptions<TData, TError>(params(), clientOptions), ...query }
  }, queryClient)
}

export function getReportsBatchMdrReportsQueryKey(
  options?: Parameters<typeof client.reports.batch_mdr_reports.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['reports', '/reports/batch_mdr_reports', keyArgs] as const
}

export function getReportsBatchMdrReportsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.reports.batch_mdr_reports.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.reports.batch_mdr_reports.get>>['error'], null>,
>(options?: Parameters<typeof client.reports.batch_mdr_reports.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.reports.batch_mdr_reports.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getReportsBatchMdrReportsQueryKey>
  >({
    queryKey: getReportsBatchMdrReportsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.reports.batch_mdr_reports.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createReportsBatchMdrReports<
  TData = Extract<
    Awaited<ReturnType<typeof client.reports.batch_mdr_reports.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.reports.batch_mdr_reports.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<typeof client.reports.batch_mdr_reports.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getReportsBatchMdrReportsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.reports.batch_mdr_reports.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getReportsBatchMdrReportsQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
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

export function createPostReportsBatchMdrReports<
  TError = Exclude<
    Awaited<ReturnType<typeof client.reports.batch_mdr_reports.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostReportsBatchMdrReportsMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getReportsBatchMdrReportsIdQueryKey(
  params: Parameters<typeof client.reports.batch_mdr_reports>[0],
) {
  return ['reports', '/reports/batch_mdr_reports/{id}', params] as const
}

export function getReportsBatchMdrReportsIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.reports.batch_mdr_reports>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.reports.batch_mdr_reports>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.reports.batch_mdr_reports>[0],
  options?: Parameters<ReturnType<typeof client.reports.batch_mdr_reports>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.reports.batch_mdr_reports>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getReportsBatchMdrReportsIdQueryKey>
  >({
    queryKey: getReportsBatchMdrReportsIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.reports
        .batch_mdr_reports(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createReportsBatchMdrReportsId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.reports.batch_mdr_reports>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.reports.batch_mdr_reports>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.reports.batch_mdr_reports>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.reports.batch_mdr_reports>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getReportsBatchMdrReportsIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.reports.batch_mdr_reports>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getReportsBatchMdrReportsIdQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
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
>(params: Parameters<typeof client.reports.batch_mdr_reports>[0]) {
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
      const { data, error } = await client.reports.batch_mdr_reports(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createDeleteReportsBatchMdrReportsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.reports.batch_mdr_reports>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.reports.batch_mdr_reports>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getDeleteReportsBatchMdrReportsIdMutationOptions<
      TError,
      TOnMutateResult
    >(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getReportsCdrUsageReportsSyncQueryKey(
  options: Parameters<typeof client.reports.cdr_usage_reports.sync.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['reports', '/reports/cdr_usage_reports/sync', keyArgs] as const
}

export function getReportsCdrUsageReportsSyncQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.reports.cdr_usage_reports.sync.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.reports.cdr_usage_reports.sync.get>>['error'],
    null
  >,
>(options: Parameters<typeof client.reports.cdr_usage_reports.sync.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.reports.cdr_usage_reports.sync.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getReportsCdrUsageReportsSyncQueryKey>
  >({
    queryKey: getReportsCdrUsageReportsSyncQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.reports.cdr_usage_reports.sync.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createReportsCdrUsageReportsSync<
  TData = Extract<
    Awaited<ReturnType<typeof client.reports.cdr_usage_reports.sync.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.reports.cdr_usage_reports.sync.get>>['error'],
    null
  >,
>(
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<typeof client.reports.cdr_usage_reports.sync.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getReportsCdrUsageReportsSyncQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.reports.cdr_usage_reports.sync.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return { ...getReportsCdrUsageReportsSyncQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getReportsMdrUsageReportsQueryKey(
  options?: Parameters<typeof client.reports.mdr_usage_reports.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['reports', '/reports/mdr_usage_reports', keyArgs] as const
}

export function getReportsMdrUsageReportsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.reports.mdr_usage_reports.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.reports.mdr_usage_reports.get>>['error'], null>,
>(options?: Parameters<typeof client.reports.mdr_usage_reports.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.reports.mdr_usage_reports.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getReportsMdrUsageReportsQueryKey>
  >({
    queryKey: getReportsMdrUsageReportsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.reports.mdr_usage_reports.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createReportsMdrUsageReports<
  TData = Extract<
    Awaited<ReturnType<typeof client.reports.mdr_usage_reports.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.reports.mdr_usage_reports.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<typeof client.reports.mdr_usage_reports.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getReportsMdrUsageReportsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.reports.mdr_usage_reports.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getReportsMdrUsageReportsQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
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

export function createPostReportsMdrUsageReports<
  TError = Exclude<
    Awaited<ReturnType<typeof client.reports.mdr_usage_reports.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostReportsMdrUsageReportsMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getReportsMdrUsageReportsSyncQueryKey(
  options: Parameters<typeof client.reports.mdr_usage_reports.sync.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['reports', '/reports/mdr_usage_reports/sync', keyArgs] as const
}

export function getReportsMdrUsageReportsSyncQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.reports.mdr_usage_reports.sync.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.reports.mdr_usage_reports.sync.get>>['error'],
    null
  >,
>(options: Parameters<typeof client.reports.mdr_usage_reports.sync.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.reports.mdr_usage_reports.sync.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getReportsMdrUsageReportsSyncQueryKey>
  >({
    queryKey: getReportsMdrUsageReportsSyncQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.reports.mdr_usage_reports.sync.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createReportsMdrUsageReportsSync<
  TData = Extract<
    Awaited<ReturnType<typeof client.reports.mdr_usage_reports.sync.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.reports.mdr_usage_reports.sync.get>>['error'],
    null
  >,
>(
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<typeof client.reports.mdr_usage_reports.sync.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getReportsMdrUsageReportsSyncQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.reports.mdr_usage_reports.sync.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return { ...getReportsMdrUsageReportsSyncQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getReportsMdrUsageReportsIdQueryKey(
  params: Parameters<typeof client.reports.mdr_usage_reports>[0],
) {
  return ['reports', '/reports/mdr_usage_reports/{id}', params] as const
}

export function getReportsMdrUsageReportsIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.reports.mdr_usage_reports>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.reports.mdr_usage_reports>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.reports.mdr_usage_reports>[0],
  options?: Parameters<ReturnType<typeof client.reports.mdr_usage_reports>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.reports.mdr_usage_reports>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getReportsMdrUsageReportsIdQueryKey>
  >({
    queryKey: getReportsMdrUsageReportsIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.reports
        .mdr_usage_reports(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createReportsMdrUsageReportsId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.reports.mdr_usage_reports>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.reports.mdr_usage_reports>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.reports.mdr_usage_reports>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.reports.mdr_usage_reports>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getReportsMdrUsageReportsIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.reports.mdr_usage_reports>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getReportsMdrUsageReportsIdQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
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
>(params: Parameters<typeof client.reports.mdr_usage_reports>[0]) {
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
      const { data, error } = await client.reports.mdr_usage_reports(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createDeleteReportsMdrUsageReportsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.reports.mdr_usage_reports>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.reports.mdr_usage_reports>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getDeleteReportsMdrUsageReportsIdMutationOptions<
      TError,
      TOnMutateResult
    >(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getReportsMdrsQueryKey(options?: Parameters<typeof client.reports.mdrs.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['reports', '/reports/mdrs', keyArgs] as const
}

export function getReportsMdrsQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.reports.mdrs.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.reports.mdrs.get>>['error'], null>,
>(options?: Parameters<typeof client.reports.mdrs.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.reports.mdrs.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getReportsMdrsQueryKey>
  >({
    queryKey: getReportsMdrsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.reports.mdrs.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createReportsMdrs<
  TData = Extract<Awaited<ReturnType<typeof client.reports.mdrs.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.reports.mdrs.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.reports.mdrs.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getReportsMdrsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.reports.mdrs.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getReportsMdrsQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getReportsWdrsQueryKey(options?: Parameters<typeof client.reports.wdrs.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['reports', '/reports/wdrs', keyArgs] as const
}

export function getReportsWdrsQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.reports.wdrs.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.reports.wdrs.get>>['error'], null>,
>(options?: Parameters<typeof client.reports.wdrs.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.reports.wdrs.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getReportsWdrsQueryKey>
  >({
    queryKey: getReportsWdrsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.reports.wdrs.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createReportsWdrs<
  TData = Extract<Awaited<ReturnType<typeof client.reports.wdrs.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.reports.wdrs.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.reports.wdrs.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getReportsWdrsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.reports.wdrs.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getReportsWdrsQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getRequirementTypesQueryKey(
  options?: Parameters<typeof client.requirement_types.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['requirement_types', '/requirement_types', keyArgs] as const
}

export function getRequirementTypesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.requirement_types.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.requirement_types.get>>['error'], null>,
>(options?: Parameters<typeof client.requirement_types.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.requirement_types.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getRequirementTypesQueryKey>
  >({
    queryKey: getRequirementTypesQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.requirement_types.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createRequirementTypes<
  TData = Extract<
    Awaited<ReturnType<typeof client.requirement_types.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.requirement_types.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<typeof client.requirement_types.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getRequirementTypesQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.requirement_types.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getRequirementTypesQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getRequirementTypesIdQueryKey(
  params: Parameters<typeof client.requirement_types>[0],
) {
  return ['requirement_types', '/requirement_types/{id}', params] as const
}

export function getRequirementTypesIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.requirement_types>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.requirement_types>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.requirement_types>[0],
  options?: Parameters<ReturnType<typeof client.requirement_types>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.requirement_types>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getRequirementTypesIdQueryKey>
  >({
    queryKey: getRequirementTypesIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .requirement_types(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createRequirementTypesId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.requirement_types>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.requirement_types>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.requirement_types>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.requirement_types>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getRequirementTypesIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.requirement_types>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getRequirementTypesIdQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getRequirementsQueryKey(options?: Parameters<typeof client.requirements.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['requirements', '/requirements', keyArgs] as const
}

export function getRequirementsQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.requirements.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.requirements.get>>['error'], null>,
>(options?: Parameters<typeof client.requirements.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.requirements.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getRequirementsQueryKey>
  >({
    queryKey: getRequirementsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.requirements.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createRequirements<
  TData = Extract<Awaited<ReturnType<typeof client.requirements.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.requirements.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.requirements.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getRequirementsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.requirements.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getRequirementsQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getRequirementsIdQueryKey(params: Parameters<typeof client.requirements>[0]) {
  return ['requirements', '/requirements/{id}', params] as const
}

export function getRequirementsIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.requirements>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.requirements>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.requirements>[0],
  options?: Parameters<ReturnType<typeof client.requirements>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.requirements>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getRequirementsIdQueryKey>
  >({
    queryKey: getRequirementsIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .requirements(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createRequirementsId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.requirements>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.requirements>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.requirements>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.requirements>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getRequirementsIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.requirements>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getRequirementsIdQueryOptions<TData, TError>(params(), clientOptions), ...query }
  }, queryClient)
}

export function getRoomParticipantsQueryKey(
  options?: Parameters<typeof client.room_participants.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['room_participants', '/room_participants', keyArgs] as const
}

export function getRoomParticipantsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.room_participants.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.room_participants.get>>['error'], null>,
>(options?: Parameters<typeof client.room_participants.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.room_participants.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getRoomParticipantsQueryKey>
  >({
    queryKey: getRoomParticipantsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.room_participants.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createRoomParticipants<
  TData = Extract<
    Awaited<ReturnType<typeof client.room_participants.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.room_participants.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<typeof client.room_participants.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getRoomParticipantsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.room_participants.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getRoomParticipantsQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getRoomParticipantsRoomParticipantIdQueryKey(
  params: Parameters<typeof client.room_participants>[0],
) {
  return ['room_participants', '/room_participants/{room_participant_id}', params] as const
}

export function getRoomParticipantsRoomParticipantIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.room_participants>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.room_participants>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.room_participants>[0],
  options?: Parameters<ReturnType<typeof client.room_participants>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.room_participants>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getRoomParticipantsRoomParticipantIdQueryKey>
  >({
    queryKey: getRoomParticipantsRoomParticipantIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .room_participants(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createRoomParticipantsRoomParticipantId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.room_participants>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.room_participants>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.room_participants>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.room_participants>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getRoomParticipantsRoomParticipantIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.room_participants>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getRoomParticipantsRoomParticipantIdQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getRoomSessionsQueryKey(options?: Parameters<typeof client.room_sessions.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['room_sessions', '/room_sessions', keyArgs] as const
}

export function getRoomSessionsQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.room_sessions.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.room_sessions.get>>['error'], null>,
>(options?: Parameters<typeof client.room_sessions.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.room_sessions.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getRoomSessionsQueryKey>
  >({
    queryKey: getRoomSessionsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.room_sessions.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createRoomSessions<
  TData = Extract<Awaited<ReturnType<typeof client.room_sessions.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.room_sessions.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.room_sessions.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getRoomSessionsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.room_sessions.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getRoomSessionsQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getRoomSessionsRoomSessionIdQueryKey(
  params: Parameters<typeof client.room_sessions>[0],
  options?: Parameters<ReturnType<typeof client.room_sessions>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['room_sessions', '/room_sessions/{room_session_id}', params, keyArgs] as const
}

export function getRoomSessionsRoomSessionIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.room_sessions>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.room_sessions>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.room_sessions>[0],
  options?: Parameters<ReturnType<typeof client.room_sessions>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.room_sessions>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getRoomSessionsRoomSessionIdQueryKey>
  >({
    queryKey: getRoomSessionsRoomSessionIdQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .room_sessions(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createRoomSessionsRoomSessionId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.room_sessions>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.room_sessions>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.room_sessions>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.room_sessions>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getRoomSessionsRoomSessionIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.room_sessions>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getRoomSessionsRoomSessionIdQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getRoomSessionsRoomSessionIdParticipantsQueryKey(
  params: Parameters<typeof client.room_sessions>[0],
  options?: Parameters<ReturnType<typeof client.room_sessions>['participants']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'room_sessions',
    '/room_sessions/{room_session_id}/participants',
    params,
    keyArgs,
  ] as const
}

export function getRoomSessionsRoomSessionIdParticipantsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.room_sessions>['participants']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.room_sessions>['participants']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.room_sessions>[0],
  options?: Parameters<ReturnType<typeof client.room_sessions>['participants']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.room_sessions>['participants']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getRoomSessionsRoomSessionIdParticipantsQueryKey>
  >({
    queryKey: getRoomSessionsRoomSessionIdParticipantsQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .room_sessions(params)
        .participants.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createRoomSessionsRoomSessionIdParticipants<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.room_sessions>['participants']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.room_sessions>['participants']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.room_sessions>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.room_sessions>['participants']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getRoomSessionsRoomSessionIdParticipantsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.room_sessions>['participants']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getRoomSessionsRoomSessionIdParticipantsQueryOptions<TData, TError>(
        params(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
}

export function getRoomsQueryKey(options?: Parameters<typeof client.rooms.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['rooms', '/rooms', keyArgs] as const
}

export function getRoomsQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.rooms.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.rooms.get>>['error'], null>,
>(options?: Parameters<typeof client.rooms.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.rooms.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getRoomsQueryKey>
  >({
    queryKey: getRoomsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.rooms.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createRooms<
  TData = Extract<Awaited<ReturnType<typeof client.rooms.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.rooms.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.rooms.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getRoomsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.rooms.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getRoomsQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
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

export function createPostRooms<
  TError = Exclude<Awaited<ReturnType<typeof client.rooms.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<Awaited<ReturnType<typeof client.rooms.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.rooms.post>[0]
            options?: Parameters<typeof client.rooms.post>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostRoomsMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getRoomsRoomIdQueryKey(
  params: Parameters<typeof client.rooms>[0],
  options?: Parameters<ReturnType<typeof client.rooms>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['rooms', '/rooms/{room_id}', params, keyArgs] as const
}

export function getRoomsRoomIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.rooms>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.rooms>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.rooms>[0],
  options?: Parameters<ReturnType<typeof client.rooms>['get']>[0],
) {
  return queryOptions<
    Extract<Awaited<ReturnType<ReturnType<typeof client.rooms>['get']>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getRoomsRoomIdQueryKey>
  >({
    queryKey: getRoomsRoomIdQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .rooms(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createRoomsRoomId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.rooms>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.rooms>['get']>>['error'], null>,
>(
  params: () => Parameters<typeof client.rooms>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.rooms>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getRoomsRoomIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.rooms>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getRoomsRoomIdQueryOptions<TData, TError>(params(), clientOptions), ...query }
  }, queryClient)
}

export function getDeleteRoomsRoomIdMutationKey() {
  return ['rooms', '/rooms/{room_id}', 'DELETE'] as const
}

export function getDeleteRoomsRoomIdMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.rooms>['delete']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.rooms>[0]) {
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
      const { data, error } = await client.rooms(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createDeleteRoomsRoomId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.rooms>['delete']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.rooms>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getDeleteRoomsRoomIdMutationOptions<TError, TOnMutateResult>(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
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
>(params: Parameters<typeof client.rooms>[0]) {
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
        .rooms(params)
        .actions.generate_join_client_token.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostRoomsRoomIdActionsGenerateJoinClientToken<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.rooms>['actions']['generate_join_client_token']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.rooms>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostRoomsRoomIdActionsGenerateJoinClientTokenMutationOptions<
      TError,
      TOnMutateResult
    >(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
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
>(params: Parameters<typeof client.rooms>[0]) {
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
        .rooms(params)
        .actions.refresh_client_token.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostRoomsRoomIdActionsRefreshClientToken<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.rooms>['actions']['refresh_client_token']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.rooms>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostRoomsRoomIdActionsRefreshClientTokenMutationOptions<
      TError,
      TOnMutateResult
    >(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getRoomsRoomIdSessionsQueryKey(
  params: Parameters<typeof client.rooms>[0],
  options?: Parameters<ReturnType<typeof client.rooms>['sessions']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['rooms', '/rooms/{room_id}/sessions', params, keyArgs] as const
}

export function getRoomsRoomIdSessionsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.rooms>['sessions']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.rooms>['sessions']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.rooms>[0],
  options?: Parameters<ReturnType<typeof client.rooms>['sessions']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.rooms>['sessions']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getRoomsRoomIdSessionsQueryKey>
  >({
    queryKey: getRoomsRoomIdSessionsQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .rooms(params)
        .sessions.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createRoomsRoomIdSessions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.rooms>['sessions']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.rooms>['sessions']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.rooms>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.rooms>['sessions']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getRoomsRoomIdSessionsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.rooms>['sessions']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getRoomsRoomIdSessionsQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getShortCodesQueryKey(options?: Parameters<typeof client.short_codes.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['short_codes', '/short_codes', keyArgs] as const
}

export function getShortCodesQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.short_codes.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.short_codes.get>>['error'], null>,
>(options?: Parameters<typeof client.short_codes.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.short_codes.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getShortCodesQueryKey>
  >({
    queryKey: getShortCodesQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.short_codes.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createShortCodes<
  TData = Extract<Awaited<ReturnType<typeof client.short_codes.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.short_codes.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.short_codes.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getShortCodesQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.short_codes.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getShortCodesQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getShortCodesIdQueryKey(params: Parameters<typeof client.short_codes>[0]) {
  return ['short_codes', '/short_codes/{id}', params] as const
}

export function getShortCodesIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.short_codes>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.short_codes>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.short_codes>[0],
  options?: Parameters<ReturnType<typeof client.short_codes>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.short_codes>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getShortCodesIdQueryKey>
  >({
    queryKey: getShortCodesIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .short_codes(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createShortCodesId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.short_codes>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.short_codes>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.short_codes>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.short_codes>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getShortCodesIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.short_codes>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getShortCodesIdQueryOptions<TData, TError>(params(), clientOptions), ...query }
  }, queryClient)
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
>(params: Parameters<typeof client.short_codes>[0]) {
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
      const { data, error } = await client.short_codes(params).patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPatchShortCodesId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.short_codes>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.short_codes>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPatchShortCodesIdMutationOptions<TError, TOnMutateResult>(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getSimCardGroupActionsQueryKey(
  options?: Parameters<typeof client.sim_card_group_actions.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['sim_card_group_actions', '/sim_card_group_actions', keyArgs] as const
}

export function getSimCardGroupActionsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.sim_card_group_actions.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.sim_card_group_actions.get>>['error'], null>,
>(options?: Parameters<typeof client.sim_card_group_actions.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.sim_card_group_actions.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getSimCardGroupActionsQueryKey>
  >({
    queryKey: getSimCardGroupActionsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.sim_card_group_actions.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createSimCardGroupActions<
  TData = Extract<
    Awaited<ReturnType<typeof client.sim_card_group_actions.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.sim_card_group_actions.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<typeof client.sim_card_group_actions.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getSimCardGroupActionsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.sim_card_group_actions.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getSimCardGroupActionsQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getSimCardGroupActionsIdQueryKey(
  params: Parameters<typeof client.sim_card_group_actions>[0],
) {
  return ['sim_card_group_actions', '/sim_card_group_actions/{id}', params] as const
}

export function getSimCardGroupActionsIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.sim_card_group_actions>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.sim_card_group_actions>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.sim_card_group_actions>[0],
  options?: Parameters<ReturnType<typeof client.sim_card_group_actions>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.sim_card_group_actions>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getSimCardGroupActionsIdQueryKey>
  >({
    queryKey: getSimCardGroupActionsIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .sim_card_group_actions(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createSimCardGroupActionsId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.sim_card_group_actions>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.sim_card_group_actions>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.sim_card_group_actions>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.sim_card_group_actions>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getSimCardGroupActionsIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.sim_card_group_actions>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getSimCardGroupActionsIdQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getSimCardGroupsQueryKey(
  options?: Parameters<typeof client.sim_card_groups.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['sim_card_groups', '/sim_card_groups', keyArgs] as const
}

export function getSimCardGroupsQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.sim_card_groups.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.sim_card_groups.get>>['error'], null>,
>(options?: Parameters<typeof client.sim_card_groups.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.sim_card_groups.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getSimCardGroupsQueryKey>
  >({
    queryKey: getSimCardGroupsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.sim_card_groups.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createSimCardGroups<
  TData = Extract<Awaited<ReturnType<typeof client.sim_card_groups.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.sim_card_groups.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.sim_card_groups.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getSimCardGroupsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.sim_card_groups.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getSimCardGroupsQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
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

export function createPostSimCardGroups<
  TError = Exclude<Awaited<ReturnType<typeof client.sim_card_groups.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<Awaited<ReturnType<typeof client.sim_card_groups.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.sim_card_groups.post>[0]
            options?: Parameters<typeof client.sim_card_groups.post>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostSimCardGroupsMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getSimCardGroupsIdQueryKey(params: Parameters<typeof client.sim_card_groups>[0]) {
  return ['sim_card_groups', '/sim_card_groups/{id}', params] as const
}

export function getSimCardGroupsIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.sim_card_groups>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.sim_card_groups>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.sim_card_groups>[0],
  options?: Parameters<ReturnType<typeof client.sim_card_groups>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.sim_card_groups>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getSimCardGroupsIdQueryKey>
  >({
    queryKey: getSimCardGroupsIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .sim_card_groups(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createSimCardGroupsId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.sim_card_groups>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.sim_card_groups>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.sim_card_groups>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.sim_card_groups>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getSimCardGroupsIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.sim_card_groups>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getSimCardGroupsIdQueryOptions<TData, TError>(params(), clientOptions), ...query }
  }, queryClient)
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
>(params: Parameters<typeof client.sim_card_groups>[0]) {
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
      const { data, error } = await client.sim_card_groups(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createDeleteSimCardGroupsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.sim_card_groups>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.sim_card_groups>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getDeleteSimCardGroupsIdMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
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
>(params: Parameters<typeof client.sim_card_groups>[0]) {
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
      const { data, error } = await client.sim_card_groups(params).patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPatchSimCardGroupsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.sim_card_groups>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.sim_card_groups>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPatchSimCardGroupsIdMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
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
>(params: Parameters<typeof client.sim_card_groups>[0]) {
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
        .sim_card_groups(params)
        .actions.remove_private_wireless_gateway.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostSimCardGroupsIdActionsRemovePrivateWirelessGateway<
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
  params: () => Parameters<typeof client.sim_card_groups>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults =
      getPostSimCardGroupsIdActionsRemovePrivateWirelessGatewayMutationOptions<
        TError,
        TOnMutateResult
      >(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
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
>(params: Parameters<typeof client.sim_card_groups>[0]) {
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
        .sim_card_groups(params)
        .actions.set_private_wireless_gateway.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostSimCardGroupsIdActionsSetPrivateWirelessGateway<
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
  params: () => Parameters<typeof client.sim_card_groups>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostSimCardGroupsIdActionsSetPrivateWirelessGatewayMutationOptions<
      TError,
      TOnMutateResult
    >(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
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

export function createPostSimCardOrderPreview<
  TError = Exclude<Awaited<ReturnType<typeof client.sim_card_order_preview.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostSimCardOrderPreviewMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getSimCardOrdersQueryKey(
  options?: Parameters<typeof client.sim_card_orders.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['sim_card_orders', '/sim_card_orders', keyArgs] as const
}

export function getSimCardOrdersQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.sim_card_orders.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.sim_card_orders.get>>['error'], null>,
>(options?: Parameters<typeof client.sim_card_orders.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.sim_card_orders.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getSimCardOrdersQueryKey>
  >({
    queryKey: getSimCardOrdersQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.sim_card_orders.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createSimCardOrders<
  TData = Extract<Awaited<ReturnType<typeof client.sim_card_orders.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.sim_card_orders.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.sim_card_orders.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getSimCardOrdersQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.sim_card_orders.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getSimCardOrdersQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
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

export function createPostSimCardOrders<
  TError = Exclude<Awaited<ReturnType<typeof client.sim_card_orders.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<Awaited<ReturnType<typeof client.sim_card_orders.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.sim_card_orders.post>[0]
            options?: Parameters<typeof client.sim_card_orders.post>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostSimCardOrdersMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getSimCardOrdersIdQueryKey(params: Parameters<typeof client.sim_card_orders>[0]) {
  return ['sim_card_orders', '/sim_card_orders/{id}', params] as const
}

export function getSimCardOrdersIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.sim_card_orders>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.sim_card_orders>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.sim_card_orders>[0],
  options?: Parameters<ReturnType<typeof client.sim_card_orders>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.sim_card_orders>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getSimCardOrdersIdQueryKey>
  >({
    queryKey: getSimCardOrdersIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .sim_card_orders(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createSimCardOrdersId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.sim_card_orders>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.sim_card_orders>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.sim_card_orders>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.sim_card_orders>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getSimCardOrdersIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.sim_card_orders>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getSimCardOrdersIdQueryOptions<TData, TError>(params(), clientOptions), ...query }
  }, queryClient)
}

export function getSimCardsQueryKey(options?: Parameters<typeof client.sim_cards.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['sim_cards', '/sim_cards', keyArgs] as const
}

export function getSimCardsQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.sim_cards.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.sim_cards.get>>['error'], null>,
>(options?: Parameters<typeof client.sim_cards.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.sim_cards.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getSimCardsQueryKey>
  >({
    queryKey: getSimCardsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.sim_cards.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createSimCards<
  TData = Extract<Awaited<ReturnType<typeof client.sim_cards.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.sim_cards.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.sim_cards.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getSimCardsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.sim_cards.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getSimCardsQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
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

export function createPostSimCardsActionsValidateRegistrationCodes<
  TError = Exclude<
    Awaited<ReturnType<typeof client.sim_cards.actions.validate_registration_codes.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostSimCardsActionsValidateRegistrationCodesMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getSimCardsIdQueryKey(
  params: Parameters<typeof client.sim_cards>[0],
  options?: Parameters<ReturnType<typeof client.sim_cards>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['sim_cards', '/sim_cards/{id}', params, keyArgs] as const
}

export function getSimCardsIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.sim_cards>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.sim_cards>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.sim_cards>[0],
  options?: Parameters<ReturnType<typeof client.sim_cards>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.sim_cards>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getSimCardsIdQueryKey>
  >({
    queryKey: getSimCardsIdQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .sim_cards(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createSimCardsId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.sim_cards>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.sim_cards>['get']>>['error'], null>,
>(
  params: () => Parameters<typeof client.sim_cards>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.sim_cards>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getSimCardsIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.sim_cards>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getSimCardsIdQueryOptions<TData, TError>(params(), clientOptions), ...query }
  }, queryClient)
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
>(params: Parameters<typeof client.sim_cards>[0]) {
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
      const { data, error } = await client.sim_cards(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createDeleteSimCardsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.sim_cards>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.sim_cards>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getDeleteSimCardsIdMutationOptions<TError, TOnMutateResult>(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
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
>(params: Parameters<typeof client.sim_cards>[0]) {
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
      const { data, error } = await client.sim_cards(params).patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPatchSimCardsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.sim_cards>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.sim_cards>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPatchSimCardsIdMutationOptions<TError, TOnMutateResult>(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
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
>(params: Parameters<typeof client.sim_cards>[0]) {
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
      const { data, error } = await client.sim_cards(params).actions.disable.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostSimCardsIdActionsDisable<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.sim_cards>['actions']['disable']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.sim_cards>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostSimCardsIdActionsDisableMutationOptions<
      TError,
      TOnMutateResult
    >(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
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
>(params: Parameters<typeof client.sim_cards>[0]) {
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
      const { data, error } = await client.sim_cards(params).actions.enable.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostSimCardsIdActionsEnable<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.sim_cards>['actions']['enable']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.sim_cards>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostSimCardsIdActionsEnableMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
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
>(params: Parameters<typeof client.sim_cards>[0]) {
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
      const { data, error } = await client.sim_cards(params).actions.set_standby.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostSimCardsIdActionsSetStandby<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.sim_cards>['actions']['set_standby']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.sim_cards>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostSimCardsIdActionsSetStandbyMutationOptions<
      TError,
      TOnMutateResult
    >(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getSimCardsSimCardIdNetworkPreferencesQueryKey(
  params: Parameters<typeof client.sim_cards>[0],
  options?: Parameters<ReturnType<typeof client.sim_cards>['network_preferences']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['sim_cards', '/sim_cards/{sim_card_id}/network_preferences', params, keyArgs] as const
}

export function getSimCardsSimCardIdNetworkPreferencesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.sim_cards>['network_preferences']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.sim_cards>['network_preferences']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.sim_cards>[0],
  options?: Parameters<ReturnType<typeof client.sim_cards>['network_preferences']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.sim_cards>['network_preferences']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getSimCardsSimCardIdNetworkPreferencesQueryKey>
  >({
    queryKey: getSimCardsSimCardIdNetworkPreferencesQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .sim_cards(params)
        .network_preferences.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createSimCardsSimCardIdNetworkPreferences<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.sim_cards>['network_preferences']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.sim_cards>['network_preferences']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.sim_cards>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.sim_cards>['network_preferences']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getSimCardsSimCardIdNetworkPreferencesQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.sim_cards>['network_preferences']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getSimCardsSimCardIdNetworkPreferencesQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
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
>(params: Parameters<typeof client.sim_cards>[0]) {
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
      const { data, error } = await client.sim_cards(params).network_preferences.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPutSimCardsSimCardIdNetworkPreferences<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.sim_cards>['network_preferences']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.sim_cards>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPutSimCardsSimCardIdNetworkPreferencesMutationOptions<
      TError,
      TOnMutateResult
    >(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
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
>(params: Parameters<typeof client.sim_cards>[0]) {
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
        .sim_cards(params)
        .network_preferences.delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createDeleteSimCardsSimCardIdNetworkPreferences<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.sim_cards>['network_preferences']['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.sim_cards>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getDeleteSimCardsSimCardIdNetworkPreferencesMutationOptions<
      TError,
      TOnMutateResult
    >(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getSimCardsSimCardIdPublicIpQueryKey(
  params: Parameters<typeof client.sim_cards>[0],
) {
  return ['sim_cards', '/sim_cards/{sim_card_id}/public_ip', params] as const
}

export function getSimCardsSimCardIdPublicIpQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.sim_cards>['public_ip']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.sim_cards>['public_ip']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.sim_cards>[0],
  options?: Parameters<ReturnType<typeof client.sim_cards>['public_ip']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.sim_cards>['public_ip']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getSimCardsSimCardIdPublicIpQueryKey>
  >({
    queryKey: getSimCardsSimCardIdPublicIpQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .sim_cards(params)
        .public_ip.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createSimCardsSimCardIdPublicIp<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.sim_cards>['public_ip']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.sim_cards>['public_ip']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.sim_cards>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.sim_cards>['public_ip']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getSimCardsSimCardIdPublicIpQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.sim_cards>['public_ip']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getSimCardsSimCardIdPublicIpQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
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
>(params: Parameters<typeof client.sim_cards>[0]) {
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
      const { data, error } = await client.sim_cards(params).public_ip.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostSimCardsSimCardIdPublicIp<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.sim_cards>['public_ip']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.sim_cards>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostSimCardsSimCardIdPublicIpMutationOptions<
      TError,
      TOnMutateResult
    >(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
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
>(params: Parameters<typeof client.sim_cards>[0]) {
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
      const { data, error } = await client.sim_cards(params).public_ip.delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createDeleteSimCardsSimCardIdPublicIp<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.sim_cards>['public_ip']['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.sim_cards>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getDeleteSimCardsSimCardIdPublicIpMutationOptions<
      TError,
      TOnMutateResult
    >(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getSimCardsSimCardIdWirelessConnectivityLogsQueryKey(
  params: Parameters<typeof client.sim_cards>[0],
  options?: Parameters<ReturnType<typeof client.sim_cards>['wireless_connectivity_logs']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'sim_cards',
    '/sim_cards/{sim_card_id}/wireless_connectivity_logs',
    params,
    keyArgs,
  ] as const
}

export function getSimCardsSimCardIdWirelessConnectivityLogsQueryOptions<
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
  params: Parameters<typeof client.sim_cards>[0],
  options?: Parameters<ReturnType<typeof client.sim_cards>['wireless_connectivity_logs']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.sim_cards>['wireless_connectivity_logs']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getSimCardsSimCardIdWirelessConnectivityLogsQueryKey>
  >({
    queryKey: getSimCardsSimCardIdWirelessConnectivityLogsQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .sim_cards(params)
        .wireless_connectivity_logs.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createSimCardsSimCardIdWirelessConnectivityLogs<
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
  params: () => Parameters<typeof client.sim_cards>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.sim_cards>['wireless_connectivity_logs']['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getSimCardsSimCardIdWirelessConnectivityLogsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<typeof client.sim_cards>['wireless_connectivity_logs']['get']
    >[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getSimCardsSimCardIdWirelessConnectivityLogsQueryOptions<TData, TError>(
        params(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
}

export function getSubNumberOrdersQueryKey(
  options?: Parameters<typeof client.sub_number_orders.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['sub_number_orders', '/sub_number_orders', keyArgs] as const
}

export function getSubNumberOrdersQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.sub_number_orders.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.sub_number_orders.get>>['error'], null>,
>(options?: Parameters<typeof client.sub_number_orders.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.sub_number_orders.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getSubNumberOrdersQueryKey>
  >({
    queryKey: getSubNumberOrdersQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.sub_number_orders.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createSubNumberOrders<
  TData = Extract<
    Awaited<ReturnType<typeof client.sub_number_orders.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.sub_number_orders.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<typeof client.sub_number_orders.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getSubNumberOrdersQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.sub_number_orders.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getSubNumberOrdersQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getSubNumberOrdersSubNumberOrderIdQueryKey(
  params: Parameters<typeof client.sub_number_orders>[0],
  options?: Parameters<ReturnType<typeof client.sub_number_orders>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['sub_number_orders', '/sub_number_orders/{sub_number_order_id}', params, keyArgs] as const
}

export function getSubNumberOrdersSubNumberOrderIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.sub_number_orders>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.sub_number_orders>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.sub_number_orders>[0],
  options?: Parameters<ReturnType<typeof client.sub_number_orders>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.sub_number_orders>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getSubNumberOrdersSubNumberOrderIdQueryKey>
  >({
    queryKey: getSubNumberOrdersSubNumberOrderIdQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .sub_number_orders(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createSubNumberOrdersSubNumberOrderId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.sub_number_orders>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.sub_number_orders>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.sub_number_orders>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.sub_number_orders>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getSubNumberOrdersSubNumberOrderIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.sub_number_orders>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getSubNumberOrdersSubNumberOrderIdQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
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
>(params: Parameters<typeof client.sub_number_orders>[0]) {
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
      const { data, error } = await client.sub_number_orders(params).patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPatchSubNumberOrdersSubNumberOrderId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.sub_number_orders>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.sub_number_orders>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPatchSubNumberOrdersSubNumberOrderIdMutationOptions<
      TError,
      TOnMutateResult
    >(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getTelephonyCredentialsQueryKey(
  options?: Parameters<typeof client.telephony_credentials.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['telephony_credentials', '/telephony_credentials', keyArgs] as const
}

export function getTelephonyCredentialsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.telephony_credentials.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.telephony_credentials.get>>['error'], null>,
>(options?: Parameters<typeof client.telephony_credentials.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.telephony_credentials.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getTelephonyCredentialsQueryKey>
  >({
    queryKey: getTelephonyCredentialsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.telephony_credentials.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createTelephonyCredentials<
  TData = Extract<
    Awaited<ReturnType<typeof client.telephony_credentials.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.telephony_credentials.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<typeof client.telephony_credentials.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getTelephonyCredentialsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.telephony_credentials.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getTelephonyCredentialsQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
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

export function createPostTelephonyCredentials<
  TError = Exclude<Awaited<ReturnType<typeof client.telephony_credentials.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostTelephonyCredentialsMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getTelephonyCredentialsTagsQueryKey(
  options?: Parameters<typeof client.telephony_credentials.tags.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['telephony_credentials', '/telephony_credentials/tags', keyArgs] as const
}

export function getTelephonyCredentialsTagsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.telephony_credentials.tags.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.telephony_credentials.tags.get>>['error'],
    null
  >,
>(options?: Parameters<typeof client.telephony_credentials.tags.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.telephony_credentials.tags.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getTelephonyCredentialsTagsQueryKey>
  >({
    queryKey: getTelephonyCredentialsTagsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.telephony_credentials.tags.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createTelephonyCredentialsTags<
  TData = Extract<
    Awaited<ReturnType<typeof client.telephony_credentials.tags.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.telephony_credentials.tags.get>>['error'],
    null
  >,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<typeof client.telephony_credentials.tags.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getTelephonyCredentialsTagsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.telephony_credentials.tags.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getTelephonyCredentialsTagsQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getTelephonyCredentialsIdQueryKey(
  params: Parameters<typeof client.telephony_credentials>[0],
) {
  return ['telephony_credentials', '/telephony_credentials/{id}', params] as const
}

export function getTelephonyCredentialsIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.telephony_credentials>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.telephony_credentials>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.telephony_credentials>[0],
  options?: Parameters<ReturnType<typeof client.telephony_credentials>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.telephony_credentials>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getTelephonyCredentialsIdQueryKey>
  >({
    queryKey: getTelephonyCredentialsIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .telephony_credentials(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createTelephonyCredentialsId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.telephony_credentials>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.telephony_credentials>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.telephony_credentials>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.telephony_credentials>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getTelephonyCredentialsIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.telephony_credentials>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getTelephonyCredentialsIdQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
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
>(params: Parameters<typeof client.telephony_credentials>[0]) {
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
      const { data, error } = await client.telephony_credentials(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createDeleteTelephonyCredentialsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.telephony_credentials>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.telephony_credentials>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getDeleteTelephonyCredentialsIdMutationOptions<
      TError,
      TOnMutateResult
    >(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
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
>(params: Parameters<typeof client.telephony_credentials>[0]) {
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
      const { data, error } = await client.telephony_credentials(params).patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPatchTelephonyCredentialsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.telephony_credentials>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.telephony_credentials>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPatchTelephonyCredentialsIdMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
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
  params: Parameters<typeof client.telephony_credentials>[0],
  params2: Parameters<ReturnType<typeof client.telephony_credentials>['actions']>[0],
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
        .telephony_credentials(params)
        .actions(params2)
        .post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostTelephonyCredentialsIdActionsAction<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.telephony_credentials>['actions']>['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.telephony_credentials>[0],
  params2: () => Parameters<ReturnType<typeof client.telephony_credentials>['actions']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostTelephonyCredentialsIdActionsActionMutationOptions<
      TError,
      TOnMutateResult
    >(params(), params2())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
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
>(params: Parameters<typeof client.telephony_credentials>[0]) {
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
      const { data, error } = await client.telephony_credentials(params).token.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostTelephonyCredentialsIdToken<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.telephony_credentials>['token']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.telephony_credentials>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostTelephonyCredentialsIdTokenMutationOptions<
      TError,
      TOnMutateResult
    >(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getTexmlApplicationsQueryKey(
  options?: Parameters<typeof client.texml_applications.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['texml_applications', '/texml_applications', keyArgs] as const
}

export function getTexmlApplicationsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.texml_applications.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.texml_applications.get>>['error'], null>,
>(options?: Parameters<typeof client.texml_applications.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.texml_applications.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getTexmlApplicationsQueryKey>
  >({
    queryKey: getTexmlApplicationsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.texml_applications.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createTexmlApplications<
  TData = Extract<
    Awaited<ReturnType<typeof client.texml_applications.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.texml_applications.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<typeof client.texml_applications.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getTexmlApplicationsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.texml_applications.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getTexmlApplicationsQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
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

export function createPostTexmlApplications<
  TError = Exclude<Awaited<ReturnType<typeof client.texml_applications.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostTexmlApplicationsMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getTexmlApplicationsIdQueryKey(
  params: Parameters<typeof client.texml_applications>[0],
) {
  return ['texml_applications', '/texml_applications/{id}', params] as const
}

export function getTexmlApplicationsIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.texml_applications>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.texml_applications>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.texml_applications>[0],
  options?: Parameters<ReturnType<typeof client.texml_applications>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.texml_applications>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getTexmlApplicationsIdQueryKey>
  >({
    queryKey: getTexmlApplicationsIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .texml_applications(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createTexmlApplicationsId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.texml_applications>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.texml_applications>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.texml_applications>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.texml_applications>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getTexmlApplicationsIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.texml_applications>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getTexmlApplicationsIdQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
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
>(params: Parameters<typeof client.texml_applications>[0]) {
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
      const { data, error } = await client.texml_applications(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createDeleteTexmlApplicationsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.texml_applications>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.texml_applications>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getDeleteTexmlApplicationsIdMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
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
>(params: Parameters<typeof client.texml_applications>[0]) {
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
      const { data, error } = await client.texml_applications(params).patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPatchTexmlApplicationsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.texml_applications>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.texml_applications>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPatchTexmlApplicationsIdMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getVerificationsByPhoneNumberPhoneNumberQueryKey(
  params: Parameters<typeof client.verifications.by_phone_number>[0],
) {
  return ['verifications', '/verifications/by_phone_number/{phone_number}', params] as const
}

export function getVerificationsByPhoneNumberPhoneNumberQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.verifications.by_phone_number>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.verifications.by_phone_number>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.verifications.by_phone_number>[0],
  options?: Parameters<ReturnType<typeof client.verifications.by_phone_number>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.verifications.by_phone_number>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getVerificationsByPhoneNumberPhoneNumberQueryKey>
  >({
    queryKey: getVerificationsByPhoneNumberPhoneNumberQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.verifications
        .by_phone_number(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createVerificationsByPhoneNumberPhoneNumber<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.verifications.by_phone_number>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.verifications.by_phone_number>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.verifications.by_phone_number>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.verifications.by_phone_number>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getVerificationsByPhoneNumberPhoneNumberQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.verifications.by_phone_number>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getVerificationsByPhoneNumberPhoneNumberQueryOptions<TData, TError>(
        params(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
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
>(params: Parameters<typeof client.verifications.by_phone_number>[0]) {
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
        .by_phone_number(params)
        .actions.verify.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostVerificationsByPhoneNumberPhoneNumberActionsVerify<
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
  params: () => Parameters<typeof client.verifications.by_phone_number>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults =
      getPostVerificationsByPhoneNumberPhoneNumberActionsVerifyMutationOptions<
        TError,
        TOnMutateResult
      >(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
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

export function createPostVerificationsCall<
  TError = Exclude<Awaited<ReturnType<typeof client.verifications.call.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostVerificationsCallMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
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

export function createPostVerificationsFlashcall<
  TError = Exclude<Awaited<ReturnType<typeof client.verifications.flashcall.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostVerificationsFlashcallMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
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

export function createPostVerificationsPsd2<
  TError = Exclude<Awaited<ReturnType<typeof client.verifications.psd2.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostVerificationsPsd2MutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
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

export function createPostVerificationsSms<
  TError = Exclude<Awaited<ReturnType<typeof client.verifications.sms.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostVerificationsSmsMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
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

export function createPostVerificationsWhatsapp<
  TError = Exclude<Awaited<ReturnType<typeof client.verifications.whatsapp.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostVerificationsWhatsappMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getVerificationsVerificationIdQueryKey(
  params: Parameters<typeof client.verifications>[0],
) {
  return ['verifications', '/verifications/{verification_id}', params] as const
}

export function getVerificationsVerificationIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.verifications>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.verifications>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.verifications>[0],
  options?: Parameters<ReturnType<typeof client.verifications>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.verifications>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getVerificationsVerificationIdQueryKey>
  >({
    queryKey: getVerificationsVerificationIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .verifications(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createVerificationsVerificationId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.verifications>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.verifications>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.verifications>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.verifications>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getVerificationsVerificationIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.verifications>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getVerificationsVerificationIdQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getVerifyProfilesQueryKey(
  options?: Parameters<typeof client.verify_profiles.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['verify_profiles', '/verify_profiles', keyArgs] as const
}

export function getVerifyProfilesQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.verify_profiles.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.verify_profiles.get>>['error'], null>,
>(options?: Parameters<typeof client.verify_profiles.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.verify_profiles.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getVerifyProfilesQueryKey>
  >({
    queryKey: getVerifyProfilesQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.verify_profiles.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createVerifyProfiles<
  TData = Extract<Awaited<ReturnType<typeof client.verify_profiles.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.verify_profiles.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.verify_profiles.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getVerifyProfilesQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.verify_profiles.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getVerifyProfilesQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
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

export function createPostVerifyProfiles<
  TError = Exclude<Awaited<ReturnType<typeof client.verify_profiles.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<Awaited<ReturnType<typeof client.verify_profiles.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.verify_profiles.post>[0]
            options?: Parameters<typeof client.verify_profiles.post>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostVerifyProfilesMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getVerifyProfilesVerifyProfileIdQueryKey(
  params: Parameters<typeof client.verify_profiles>[0],
) {
  return ['verify_profiles', '/verify_profiles/{verify_profile_id}', params] as const
}

export function getVerifyProfilesVerifyProfileIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.verify_profiles>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.verify_profiles>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.verify_profiles>[0],
  options?: Parameters<ReturnType<typeof client.verify_profiles>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.verify_profiles>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getVerifyProfilesVerifyProfileIdQueryKey>
  >({
    queryKey: getVerifyProfilesVerifyProfileIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .verify_profiles(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createVerifyProfilesVerifyProfileId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.verify_profiles>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.verify_profiles>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.verify_profiles>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.verify_profiles>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getVerifyProfilesVerifyProfileIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.verify_profiles>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getVerifyProfilesVerifyProfileIdQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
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
>(params: Parameters<typeof client.verify_profiles>[0]) {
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
      const { data, error } = await client.verify_profiles(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createDeleteVerifyProfilesVerifyProfileId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.verify_profiles>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.verify_profiles>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getDeleteVerifyProfilesVerifyProfileIdMutationOptions<
      TError,
      TOnMutateResult
    >(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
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
>(params: Parameters<typeof client.verify_profiles>[0]) {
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
      const { data, error } = await client.verify_profiles(params).patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPatchVerifyProfilesVerifyProfileId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.verify_profiles>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.verify_profiles>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPatchVerifyProfilesVerifyProfileIdMutationOptions<
      TError,
      TOnMutateResult
    >(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getWebhookDeliveriesQueryKey(
  options?: Parameters<typeof client.webhook_deliveries.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['webhook_deliveries', '/webhook_deliveries', keyArgs] as const
}

export function getWebhookDeliveriesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.webhook_deliveries.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.webhook_deliveries.get>>['error'], null>,
>(options?: Parameters<typeof client.webhook_deliveries.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.webhook_deliveries.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getWebhookDeliveriesQueryKey>
  >({
    queryKey: getWebhookDeliveriesQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.webhook_deliveries.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createWebhookDeliveries<
  TData = Extract<
    Awaited<ReturnType<typeof client.webhook_deliveries.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.webhook_deliveries.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<typeof client.webhook_deliveries.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getWebhookDeliveriesQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.webhook_deliveries.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getWebhookDeliveriesQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getWebhookDeliveriesIdQueryKey(
  params: Parameters<typeof client.webhook_deliveries>[0],
) {
  return ['webhook_deliveries', '/webhook_deliveries/{id}', params] as const
}

export function getWebhookDeliveriesIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.webhook_deliveries>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.webhook_deliveries>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.webhook_deliveries>[0],
  options?: Parameters<ReturnType<typeof client.webhook_deliveries>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.webhook_deliveries>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getWebhookDeliveriesIdQueryKey>
  >({
    queryKey: getWebhookDeliveriesIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .webhook_deliveries(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createWebhookDeliveriesId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.webhook_deliveries>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.webhook_deliveries>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.webhook_deliveries>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.webhook_deliveries>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getWebhookDeliveriesIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.webhook_deliveries>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getWebhookDeliveriesIdQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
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

export function createPostWhatsappContacts<
  TError = Exclude<Awaited<ReturnType<typeof client.whatsapp_contacts.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostWhatsappContactsMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getWhatsappDetailRecordReportsQueryKey(
  options?: Parameters<typeof client.whatsapp_detail_record_reports.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['whatsapp_detail_record_reports', '/whatsapp_detail_record_reports', keyArgs] as const
}

export function getWhatsappDetailRecordReportsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.whatsapp_detail_record_reports.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.whatsapp_detail_record_reports.get>>['error'],
    null
  >,
>(options?: Parameters<typeof client.whatsapp_detail_record_reports.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.whatsapp_detail_record_reports.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getWhatsappDetailRecordReportsQueryKey>
  >({
    queryKey: getWhatsappDetailRecordReportsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.whatsapp_detail_record_reports.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createWhatsappDetailRecordReports<
  TData = Extract<
    Awaited<ReturnType<typeof client.whatsapp_detail_record_reports.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.whatsapp_detail_record_reports.get>>['error'],
    null
  >,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<typeof client.whatsapp_detail_record_reports.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getWhatsappDetailRecordReportsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.whatsapp_detail_record_reports.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getWhatsappDetailRecordReportsQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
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

export function createPostWhatsappDetailRecordReports<
  TError = Exclude<
    Awaited<ReturnType<typeof client.whatsapp_detail_record_reports.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostWhatsappDetailRecordReportsMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getWhatsappDetailRecordReportsIdQueryKey(
  params: Parameters<typeof client.whatsapp_detail_record_reports>[0],
) {
  return ['whatsapp_detail_record_reports', '/whatsapp_detail_record_reports/{id}', params] as const
}

export function getWhatsappDetailRecordReportsIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.whatsapp_detail_record_reports>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.whatsapp_detail_record_reports>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.whatsapp_detail_record_reports>[0],
  options?: Parameters<ReturnType<typeof client.whatsapp_detail_record_reports>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.whatsapp_detail_record_reports>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getWhatsappDetailRecordReportsIdQueryKey>
  >({
    queryKey: getWhatsappDetailRecordReportsIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .whatsapp_detail_record_reports(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createWhatsappDetailRecordReportsId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.whatsapp_detail_record_reports>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.whatsapp_detail_record_reports>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.whatsapp_detail_record_reports>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.whatsapp_detail_record_reports>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getWhatsappDetailRecordReportsIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.whatsapp_detail_record_reports>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getWhatsappDetailRecordReportsIdQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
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
>(params: Parameters<typeof client.whatsapp_detail_record_reports>[0]) {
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
        .whatsapp_detail_record_reports(params)
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createDeleteWhatsappDetailRecordReportsId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.whatsapp_detail_record_reports>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.whatsapp_detail_record_reports>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getDeleteWhatsappDetailRecordReportsIdMutationOptions<
      TError,
      TOnMutateResult
    >(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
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

export function createPostWhatsappMedia<
  TError = Exclude<Awaited<ReturnType<typeof client.whatsapp_media.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<Awaited<ReturnType<typeof client.whatsapp_media.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.whatsapp_media.post>[0]
            options?: Parameters<typeof client.whatsapp_media.post>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostWhatsappMediaMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getWhatsappMediaWhatsappUserIdMediaIdQueryKey(
  params: Parameters<typeof client.whatsapp_media>[0],
  params2: Parameters<ReturnType<typeof client.whatsapp_media>>[0],
) {
  return [
    'whatsapp_media',
    '/whatsapp_media/{whatsapp_user_id}/{media_id}',
    params,
    params2,
  ] as const
}

export function getWhatsappMediaWhatsappUserIdMediaIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.whatsapp_media>>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.whatsapp_media>>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.whatsapp_media>[0],
  params2: Parameters<ReturnType<typeof client.whatsapp_media>>[0],
  options?: Parameters<ReturnType<ReturnType<typeof client.whatsapp_media>>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.whatsapp_media>>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getWhatsappMediaWhatsappUserIdMediaIdQueryKey>
  >({
    queryKey: getWhatsappMediaWhatsappUserIdMediaIdQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .whatsapp_media(params)(params2)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createWhatsappMediaWhatsappUserIdMediaId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.whatsapp_media>>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.whatsapp_media>>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.whatsapp_media>[0],
  params2: () => Parameters<ReturnType<typeof client.whatsapp_media>>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.whatsapp_media>>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getWhatsappMediaWhatsappUserIdMediaIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.whatsapp_media>>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getWhatsappMediaWhatsappUserIdMediaIdQueryOptions<TData, TError>(
        params(),
        params2(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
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
  params: Parameters<typeof client.whatsapp_media>[0],
  params2: Parameters<ReturnType<typeof client.whatsapp_media>>[0],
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
      const { data, error } = await client.whatsapp_media(params)(params2).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createDeleteWhatsappMediaWhatsappUserIdMediaId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.whatsapp_media>>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.whatsapp_media>[0],
  params2: () => Parameters<ReturnType<typeof client.whatsapp_media>>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getDeleteWhatsappMediaWhatsappUserIdMediaIdMutationOptions<
      TError,
      TOnMutateResult
    >(params(), params2())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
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

export function createPostWhatsappMessages<
  TError = Exclude<Awaited<ReturnType<typeof client.whatsapp_messages.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostWhatsappMessagesMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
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
>(params: Parameters<typeof client.whatsapp_messages>[0]) {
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
      const { data, error } = await client.whatsapp_messages(params).patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPatchWhatsappMessagesMessageId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.whatsapp_messages>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.whatsapp_messages>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPatchWhatsappMessagesMessageIdMutationOptions<
      TError,
      TOnMutateResult
    >(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getWhatsappUsageAggregationsQueryKey(
  options?: Parameters<typeof client.whatsapp_usage_aggregations.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['whatsapp_usage_aggregations', '/whatsapp_usage_aggregations', keyArgs] as const
}

export function getWhatsappUsageAggregationsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.whatsapp_usage_aggregations.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.whatsapp_usage_aggregations.get>>['error'],
    null
  >,
>(options?: Parameters<typeof client.whatsapp_usage_aggregations.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.whatsapp_usage_aggregations.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getWhatsappUsageAggregationsQueryKey>
  >({
    queryKey: getWhatsappUsageAggregationsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.whatsapp_usage_aggregations.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createWhatsappUsageAggregations<
  TData = Extract<
    Awaited<ReturnType<typeof client.whatsapp_usage_aggregations.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.whatsapp_usage_aggregations.get>>['error'],
    null
  >,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<typeof client.whatsapp_usage_aggregations.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getWhatsappUsageAggregationsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.whatsapp_usage_aggregations.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getWhatsappUsageAggregationsQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getWhatsappUsersWhatsappUserIdQueryKey(
  params: Parameters<typeof client.whatsapp_users>[0],
) {
  return ['whatsapp_users', '/whatsapp_users/{whatsapp_user_id}', params] as const
}

export function getWhatsappUsersWhatsappUserIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.whatsapp_users>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.whatsapp_users>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.whatsapp_users>[0],
  options?: Parameters<ReturnType<typeof client.whatsapp_users>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.whatsapp_users>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getWhatsappUsersWhatsappUserIdQueryKey>
  >({
    queryKey: getWhatsappUsersWhatsappUserIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .whatsapp_users(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createWhatsappUsersWhatsappUserId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.whatsapp_users>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.whatsapp_users>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.whatsapp_users>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.whatsapp_users>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getWhatsappUsersWhatsappUserIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.whatsapp_users>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getWhatsappUsersWhatsappUserIdQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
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
>(params: Parameters<typeof client.whatsapp_users>[0]) {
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
      const { data, error } = await client.whatsapp_users(params).patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPatchWhatsappUsersWhatsappUserId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.whatsapp_users>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.whatsapp_users>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPatchWhatsappUsersWhatsappUserIdMutationOptions<
      TError,
      TOnMutateResult
    >(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getWirelessDetailRecordsReportsQueryKey(
  options?: Parameters<typeof client.wireless.detail_records_reports.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['wireless', '/wireless/detail_records_reports', keyArgs] as const
}

export function getWirelessDetailRecordsReportsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.wireless.detail_records_reports.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.wireless.detail_records_reports.get>>['error'],
    null
  >,
>(options?: Parameters<typeof client.wireless.detail_records_reports.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.wireless.detail_records_reports.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getWirelessDetailRecordsReportsQueryKey>
  >({
    queryKey: getWirelessDetailRecordsReportsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.wireless.detail_records_reports.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createWirelessDetailRecordsReports<
  TData = Extract<
    Awaited<ReturnType<typeof client.wireless.detail_records_reports.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.wireless.detail_records_reports.get>>['error'],
    null
  >,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<typeof client.wireless.detail_records_reports.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getWirelessDetailRecordsReportsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.wireless.detail_records_reports.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getWirelessDetailRecordsReportsQueryOptions<TData, TError>(clientOptions),
      ...query,
    }
  }, queryClient)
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

export function createPostWirelessDetailRecordsReports<
  TError = Exclude<
    Awaited<ReturnType<typeof client.wireless.detail_records_reports.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostWirelessDetailRecordsReportsMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getWirelessDetailRecordsReportsIdQueryKey(
  params: Parameters<typeof client.wireless.detail_records_reports>[0],
) {
  return ['wireless', '/wireless/detail_records_reports/{id}', params] as const
}

export function getWirelessDetailRecordsReportsIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.wireless.detail_records_reports>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.wireless.detail_records_reports>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.wireless.detail_records_reports>[0],
  options?: Parameters<ReturnType<typeof client.wireless.detail_records_reports>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.wireless.detail_records_reports>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getWirelessDetailRecordsReportsIdQueryKey>
  >({
    queryKey: getWirelessDetailRecordsReportsIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.wireless
        .detail_records_reports(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createWirelessDetailRecordsReportsId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.wireless.detail_records_reports>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.wireless.detail_records_reports>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.wireless.detail_records_reports>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.wireless.detail_records_reports>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getWirelessDetailRecordsReportsIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.wireless.detail_records_reports>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getWirelessDetailRecordsReportsIdQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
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
>(params: Parameters<typeof client.wireless.detail_records_reports>[0]) {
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
        .detail_records_reports(params)
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createDeleteWirelessDetailRecordsReportsId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.wireless.detail_records_reports>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.wireless.detail_records_reports>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getDeleteWirelessDetailRecordsReportsIdMutationOptions<
      TError,
      TOnMutateResult
    >(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}
