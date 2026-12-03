import useSWR from 'swr'
import useSWRImmutable from 'swr/immutable'
import type { Key, SWRConfiguration } from 'swr'
import useSWRMutation from 'swr/mutation'
import type { SWRMutationConfiguration } from 'swr/mutation'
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

export function getPostActionsBulkTelephonyCredentialsKey() {
  return ['actions', '/actions/bulk/telephony_credentials', 'POST'] as const
}

export function usePostActionsBulkTelephonyCredentials<
  TError = Exclude<
    Awaited<ReturnType<typeof client.actions.bulk.telephony_credentials.post>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.actions.bulk.telephony_credentials.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.actions.bulk.telephony_credentials.post>[0]
      options?: Parameters<typeof client.actions.bulk.telephony_credentials.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostActionsBulkTelephonyCredentialsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.actions.bulk.telephony_credentials.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.actions.bulk.telephony_credentials.post>[0]
        options?: Parameters<typeof client.actions.bulk.telephony_credentials.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.actions.bulk.telephony_credentials.post>[0]
            options?: Parameters<typeof client.actions.bulk.telephony_credentials.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.actions.bulk.telephony_credentials.post(
          arg.body,
          arg.options,
        )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteActionsBulkTelephonyCredentialsKey() {
  return ['actions', '/actions/bulk/telephony_credentials', 'DELETE'] as const
}

export function useDeleteActionsBulkTelephonyCredentials<
  TError = Exclude<
    Awaited<ReturnType<typeof client.actions.bulk.telephony_credentials.delete>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.actions.bulk.telephony_credentials.delete>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body?: Parameters<typeof client.actions.bulk.telephony_credentials.delete>[0]
      options: Parameters<typeof client.actions.bulk.telephony_credentials.delete>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteActionsBulkTelephonyCredentialsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.actions.bulk.telephony_credentials.delete>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<typeof client.actions.bulk.telephony_credentials.delete>[0]
        options: Parameters<typeof client.actions.bulk.telephony_credentials.delete>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<typeof client.actions.bulk.telephony_credentials.delete>[0]
            options: Parameters<typeof client.actions.bulk.telephony_credentials.delete>[1]
          }
        },
      ) => {
        const { data, error } = await client.actions.bulk.telephony_credentials.delete(
          arg.body,
          arg.options,
        )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPatchActionsBulkTelephonyCredentialsKey() {
  return ['actions', '/actions/bulk/telephony_credentials', 'PATCH'] as const
}

export function usePatchActionsBulkTelephonyCredentials<
  TError = Exclude<
    Awaited<ReturnType<typeof client.actions.bulk.telephony_credentials.patch>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.actions.bulk.telephony_credentials.patch>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.actions.bulk.telephony_credentials.patch>[0]
      options: Parameters<typeof client.actions.bulk.telephony_credentials.patch>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPatchActionsBulkTelephonyCredentialsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.actions.bulk.telephony_credentials.patch>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.actions.bulk.telephony_credentials.patch>[0]
        options: Parameters<typeof client.actions.bulk.telephony_credentials.patch>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.actions.bulk.telephony_credentials.patch>[0]
            options: Parameters<typeof client.actions.bulk.telephony_credentials.patch>[1]
          }
        },
      ) => {
        const { data, error } = await client.actions.bulk.telephony_credentials.patch(
          arg.body,
          arg.options,
        )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPutActionsNetworkPreferencesSimCardsKey() {
  return ['actions', '/actions/network_preferences/sim_cards', 'PUT'] as const
}

export function usePutActionsNetworkPreferencesSimCards<
  TError = Exclude<
    Awaited<ReturnType<typeof client.actions.network_preferences.sim_cards.put>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.actions.network_preferences.sim_cards.put>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.actions.network_preferences.sim_cards.put>[0]
      options?: Parameters<typeof client.actions.network_preferences.sim_cards.put>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutActionsNetworkPreferencesSimCardsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.actions.network_preferences.sim_cards.put>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.actions.network_preferences.sim_cards.put>[0]
        options?: Parameters<typeof client.actions.network_preferences.sim_cards.put>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.actions.network_preferences.sim_cards.put>[0]
            options?: Parameters<typeof client.actions.network_preferences.sim_cards.put>[1]
          }
        },
      ) => {
        const { data, error } = await client.actions.network_preferences.sim_cards.put(
          arg.body,
          arg.options,
        )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostActionsRegisterSimCardsKey() {
  return ['actions', '/actions/register/sim_cards', 'POST'] as const
}

export function usePostActionsRegisterSimCards<
  TError = Exclude<
    Awaited<ReturnType<typeof client.actions.register.sim_cards.post>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.actions.register.sim_cards.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.actions.register.sim_cards.post>[0]
      options?: Parameters<typeof client.actions.register.sim_cards.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostActionsRegisterSimCardsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.actions.register.sim_cards.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.actions.register.sim_cards.post>[0]
        options?: Parameters<typeof client.actions.register.sim_cards.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.actions.register.sim_cards.post>[0]
            options?: Parameters<typeof client.actions.register.sim_cards.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.actions.register.sim_cards.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostActionsActionTelephonyCredentialsKey() {
  return ['actions', '/actions/{action}/telephony_credentials', 'POST'] as const
}

export function usePostActionsActionTelephonyCredentials<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.actions>['telephony_credentials']['post']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.actions>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.actions>['telephony_credentials']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.actions>['telephony_credentials']['post']>[0]
        options: Parameters<ReturnType<typeof client.actions>['telephony_credentials']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostActionsActionTelephonyCredentialsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.actions>['telephony_credentials']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.actions>['telephony_credentials']['post']>[0]
        options: Parameters<ReturnType<typeof client.actions>['telephony_credentials']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.actions>['telephony_credentials']['post']>[0]
            options: Parameters<
              ReturnType<typeof client.actions>['telephony_credentials']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .actions(params)
          .telephony_credentials.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetAddressesKey(options?: Parameters<typeof client.addresses.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['addresses', '/addresses', keyArgs] as const
}

export function useGetAddresses<
  TError = Exclude<Awaited<ReturnType<typeof client.addresses.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.addresses.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.addresses.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetAddressesKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.addresses.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.addresses.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetAddresses<
  TError = Exclude<Awaited<ReturnType<typeof client.addresses.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.addresses.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.addresses.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetAddressesKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.addresses.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.addresses.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostAddressesKey() {
  return ['addresses', '/addresses', 'POST'] as const
}

export function usePostAddresses<
  TError = Exclude<Awaited<ReturnType<typeof client.addresses.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.addresses.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.addresses.post>[0]
      options?: Parameters<typeof client.addresses.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostAddressesKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.addresses.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.addresses.post>[0]
        options?: Parameters<typeof client.addresses.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.addresses.post>[0]
            options?: Parameters<typeof client.addresses.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.addresses.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostAddressesActionsValidateKey() {
  return ['addresses', '/addresses/actions/validate', 'POST'] as const
}

export function usePostAddressesActionsValidate<
  TError = Exclude<
    Awaited<ReturnType<typeof client.addresses.actions.validate.post>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.addresses.actions.validate.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.addresses.actions.validate.post>[0]
      options?: Parameters<typeof client.addresses.actions.validate.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostAddressesActionsValidateKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.addresses.actions.validate.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.addresses.actions.validate.post>[0]
        options?: Parameters<typeof client.addresses.actions.validate.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.addresses.actions.validate.post>[0]
            options?: Parameters<typeof client.addresses.actions.validate.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.addresses.actions.validate.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetAddressesIdKey(params: Parameters<typeof client.addresses>[0]) {
  return ['addresses', '/addresses/{id}', params] as const
}

export function useGetAddressesId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.addresses>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.addresses>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.addresses>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.addresses>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetAddressesIdKey(params) : customKey) : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.addresses>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.addresses(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetAddressesId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.addresses>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.addresses>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.addresses>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.addresses>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetAddressesIdKey(params) : customKey) : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.addresses>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.addresses(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getDeleteAddressesIdKey() {
  return ['addresses', '/addresses/{id}', 'DELETE'] as const
}

export function useDeleteAddressesId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.addresses>['delete']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.addresses>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.addresses>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.addresses>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.addresses>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteAddressesIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.addresses>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.addresses>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.addresses>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.addresses>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.addresses>['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client.addresses(params).delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetAuthenticationProvidersKey(
  options?: Parameters<typeof client.authentication_providers.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['authentication_providers', '/authentication_providers', keyArgs] as const
}

export function useGetAuthenticationProviders<
  TError = Exclude<Awaited<ReturnType<typeof client.authentication_providers.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.authentication_providers.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.authentication_providers.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetAuthenticationProvidersKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<typeof client.authentication_providers.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.authentication_providers.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetAuthenticationProviders<
  TError = Exclude<Awaited<ReturnType<typeof client.authentication_providers.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.authentication_providers.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.authentication_providers.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetAuthenticationProvidersKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<typeof client.authentication_providers.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.authentication_providers.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostAuthenticationProvidersKey() {
  return ['authentication_providers', '/authentication_providers', 'POST'] as const
}

export function usePostAuthenticationProviders<
  TError = Exclude<Awaited<ReturnType<typeof client.authentication_providers.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.authentication_providers.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.authentication_providers.post>[0]
      options?: Parameters<typeof client.authentication_providers.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostAuthenticationProvidersKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.authentication_providers.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.authentication_providers.post>[0]
        options?: Parameters<typeof client.authentication_providers.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.authentication_providers.post>[0]
            options?: Parameters<typeof client.authentication_providers.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.authentication_providers.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetAuthenticationProvidersIdKey(
  params: Parameters<typeof client.authentication_providers>[0],
) {
  return ['authentication_providers', '/authentication_providers/{id}', params] as const
}

export function useGetAuthenticationProvidersId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.authentication_providers>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.authentication_providers>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.authentication_providers>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.authentication_providers>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetAuthenticationProvidersIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.authentication_providers>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.authentication_providers(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetAuthenticationProvidersId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.authentication_providers>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.authentication_providers>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.authentication_providers>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.authentication_providers>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetAuthenticationProvidersIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.authentication_providers>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.authentication_providers(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getDeleteAuthenticationProvidersIdKey() {
  return ['authentication_providers', '/authentication_providers/{id}', 'DELETE'] as const
}

export function useDeleteAuthenticationProvidersId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.authentication_providers>['delete']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.authentication_providers>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.authentication_providers>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.authentication_providers>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.authentication_providers>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteAuthenticationProvidersIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.authentication_providers>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.authentication_providers>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.authentication_providers>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.authentication_providers>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.authentication_providers>['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client
          .authentication_providers(params)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPatchAuthenticationProvidersIdKey() {
  return ['authentication_providers', '/authentication_providers/{id}', 'PATCH'] as const
}

export function usePatchAuthenticationProvidersId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.authentication_providers>['patch']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.authentication_providers>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.authentication_providers>['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.authentication_providers>['patch']>[0]
        options?: Parameters<ReturnType<typeof client.authentication_providers>['patch']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPatchAuthenticationProvidersIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.authentication_providers>['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.authentication_providers>['patch']>[0]
        options?: Parameters<ReturnType<typeof client.authentication_providers>['patch']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.authentication_providers>['patch']>[0]
            options?: Parameters<ReturnType<typeof client.authentication_providers>['patch']>[1]
          }
        },
      ) => {
        const { data, error } = await client
          .authentication_providers(params)
          .patch(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetAvailablePhoneNumberBlocksKey(
  options?: Parameters<typeof client.available_phone_number_blocks.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['available_phone_number_blocks', '/available_phone_number_blocks', keyArgs] as const
}

export function useGetAvailablePhoneNumberBlocks<
  TError = Exclude<
    Awaited<ReturnType<typeof client.available_phone_number_blocks.get>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.available_phone_number_blocks.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.available_phone_number_blocks.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetAvailablePhoneNumberBlocksKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<typeof client.available_phone_number_blocks.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.available_phone_number_blocks.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetAvailablePhoneNumberBlocks<
  TError = Exclude<
    Awaited<ReturnType<typeof client.available_phone_number_blocks.get>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.available_phone_number_blocks.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.available_phone_number_blocks.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetAvailablePhoneNumberBlocksKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<typeof client.available_phone_number_blocks.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.available_phone_number_blocks.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetAvailablePhoneNumbersKey(
  options?: Parameters<typeof client.available_phone_numbers.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['available_phone_numbers', '/available_phone_numbers', keyArgs] as const
}

export function useGetAvailablePhoneNumbers<
  TError = Exclude<Awaited<ReturnType<typeof client.available_phone_numbers.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.available_phone_numbers.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.available_phone_numbers.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetAvailablePhoneNumbersKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<typeof client.available_phone_numbers.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.available_phone_numbers.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetAvailablePhoneNumbers<
  TError = Exclude<Awaited<ReturnType<typeof client.available_phone_numbers.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.available_phone_numbers.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.available_phone_numbers.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetAvailablePhoneNumbersKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<typeof client.available_phone_numbers.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.available_phone_numbers.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetBalanceKey() {
  return ['balance', '/balance'] as const
}

export function useGetBalance<
  TError = Exclude<Awaited<ReturnType<typeof client.balance.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.balance.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.balance.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetBalanceKey() : customKey) : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.balance.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.balance.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetBalance<
  TError = Exclude<Awaited<ReturnType<typeof client.balance.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.balance.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.balance.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetBalanceKey() : customKey) : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.balance.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.balance.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetBillingGroupsKey(options?: Parameters<typeof client.billing_groups.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['billing_groups', '/billing_groups', keyArgs] as const
}

export function useGetBillingGroups<
  TError = Exclude<Awaited<ReturnType<typeof client.billing_groups.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.billing_groups.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.billing_groups.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetBillingGroupsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.billing_groups.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.billing_groups.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetBillingGroups<
  TError = Exclude<Awaited<ReturnType<typeof client.billing_groups.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.billing_groups.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.billing_groups.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetBillingGroupsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.billing_groups.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.billing_groups.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostBillingGroupsKey() {
  return ['billing_groups', '/billing_groups', 'POST'] as const
}

export function usePostBillingGroups<
  TError = Exclude<Awaited<ReturnType<typeof client.billing_groups.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.billing_groups.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.billing_groups.post>[0]
      options?: Parameters<typeof client.billing_groups.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostBillingGroupsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.billing_groups.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.billing_groups.post>[0]
        options?: Parameters<typeof client.billing_groups.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.billing_groups.post>[0]
            options?: Parameters<typeof client.billing_groups.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.billing_groups.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetBillingGroupsIdKey(params: Parameters<typeof client.billing_groups>[0]) {
  return ['billing_groups', '/billing_groups/{id}', params] as const
}

export function useGetBillingGroupsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.billing_groups>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.billing_groups>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.billing_groups>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.billing_groups>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetBillingGroupsIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.billing_groups>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.billing_groups(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetBillingGroupsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.billing_groups>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.billing_groups>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.billing_groups>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.billing_groups>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetBillingGroupsIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.billing_groups>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.billing_groups(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getDeleteBillingGroupsIdKey() {
  return ['billing_groups', '/billing_groups/{id}', 'DELETE'] as const
}

export function useDeleteBillingGroupsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.billing_groups>['delete']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.billing_groups>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.billing_groups>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.billing_groups>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.billing_groups>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteBillingGroupsIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.billing_groups>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.billing_groups>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.billing_groups>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.billing_groups>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.billing_groups>['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client.billing_groups(params).delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPatchBillingGroupsIdKey() {
  return ['billing_groups', '/billing_groups/{id}', 'PATCH'] as const
}

export function usePatchBillingGroupsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.billing_groups>['patch']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.billing_groups>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.billing_groups>['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.billing_groups>['patch']>[0]
        options?: Parameters<ReturnType<typeof client.billing_groups>['patch']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPatchBillingGroupsIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.billing_groups>['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.billing_groups>['patch']>[0]
        options?: Parameters<ReturnType<typeof client.billing_groups>['patch']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.billing_groups>['patch']>[0]
            options?: Parameters<ReturnType<typeof client.billing_groups>['patch']>[1]
          }
        },
      ) => {
        const { data, error } = await client.billing_groups(params).patch(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetCallControlApplicationsKey(
  options?: Parameters<typeof client.call_control_applications.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['call_control_applications', '/call_control_applications', keyArgs] as const
}

export function useGetCallControlApplications<
  TError = Exclude<Awaited<ReturnType<typeof client.call_control_applications.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.call_control_applications.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.call_control_applications.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetCallControlApplicationsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<typeof client.call_control_applications.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.call_control_applications.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetCallControlApplications<
  TError = Exclude<Awaited<ReturnType<typeof client.call_control_applications.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.call_control_applications.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.call_control_applications.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetCallControlApplicationsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<typeof client.call_control_applications.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.call_control_applications.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostCallControlApplicationsKey() {
  return ['call_control_applications', '/call_control_applications', 'POST'] as const
}

export function usePostCallControlApplications<
  TError = Exclude<
    Awaited<ReturnType<typeof client.call_control_applications.post>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.call_control_applications.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.call_control_applications.post>[0]
      options?: Parameters<typeof client.call_control_applications.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostCallControlApplicationsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.call_control_applications.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.call_control_applications.post>[0]
        options?: Parameters<typeof client.call_control_applications.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.call_control_applications.post>[0]
            options?: Parameters<typeof client.call_control_applications.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.call_control_applications.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetCallControlApplicationsIdKey(
  params: Parameters<typeof client.call_control_applications>[0],
) {
  return ['call_control_applications', '/call_control_applications/{id}', params] as const
}

export function useGetCallControlApplicationsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.call_control_applications>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.call_control_applications>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.call_control_applications>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.call_control_applications>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetCallControlApplicationsIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.call_control_applications>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.call_control_applications(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetCallControlApplicationsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.call_control_applications>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.call_control_applications>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.call_control_applications>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.call_control_applications>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetCallControlApplicationsIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.call_control_applications>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.call_control_applications(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getDeleteCallControlApplicationsIdKey() {
  return ['call_control_applications', '/call_control_applications/{id}', 'DELETE'] as const
}

export function useDeleteCallControlApplicationsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.call_control_applications>['delete']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.call_control_applications>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.call_control_applications>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.call_control_applications>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.call_control_applications>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteCallControlApplicationsIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.call_control_applications>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.call_control_applications>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.call_control_applications>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.call_control_applications>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.call_control_applications>['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client
          .call_control_applications(params)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPatchCallControlApplicationsIdKey() {
  return ['call_control_applications', '/call_control_applications/{id}', 'PATCH'] as const
}

export function usePatchCallControlApplicationsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.call_control_applications>['patch']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.call_control_applications>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.call_control_applications>['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.call_control_applications>['patch']>[0]
        options?: Parameters<ReturnType<typeof client.call_control_applications>['patch']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPatchCallControlApplicationsIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.call_control_applications>['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.call_control_applications>['patch']>[0]
        options?: Parameters<ReturnType<typeof client.call_control_applications>['patch']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.call_control_applications>['patch']>[0]
            options?: Parameters<ReturnType<typeof client.call_control_applications>['patch']>[1]
          }
        },
      ) => {
        const { data, error } = await client
          .call_control_applications(params)
          .patch(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetCallEventsKey(options?: Parameters<typeof client.call_events.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['call_events', '/call_events', keyArgs] as const
}

export function useGetCallEvents<
  TError = Exclude<Awaited<ReturnType<typeof client.call_events.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.call_events.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.call_events.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetCallEventsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.call_events.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.call_events.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetCallEvents<
  TError = Exclude<Awaited<ReturnType<typeof client.call_events.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.call_events.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.call_events.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetCallEventsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.call_events.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.call_events.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostCallsKey() {
  return ['calls', '/calls', 'POST'] as const
}

export function usePostCalls<
  TError = Exclude<Awaited<ReturnType<typeof client.calls.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.calls.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.calls.post>[0]
      options?: Parameters<typeof client.calls.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostCallsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.calls.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.calls.post>[0]
        options?: Parameters<typeof client.calls.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.calls.post>[0]
            options?: Parameters<typeof client.calls.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.calls.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetCallsCallControlIdKey(params: Parameters<typeof client.calls>[0]) {
  return ['calls', '/calls/{call_control_id}', params] as const
}

export function useGetCallsCallControlId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.calls>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.calls>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<Awaited<ReturnType<ReturnType<typeof client.calls>['get']>>, { error: null }>['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.calls>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetCallsCallControlIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<ReturnType<typeof client.calls>['get']>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.calls(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetCallsCallControlId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.calls>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.calls>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<Awaited<ReturnType<ReturnType<typeof client.calls>['get']>>, { error: null }>['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.calls>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetCallsCallControlIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<ReturnType<typeof client.calls>['get']>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.calls(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostCallsCallControlIdActionsAnswerKey() {
  return ['calls', '/calls/{call_control_id}/actions/answer', 'POST'] as const
}

export function usePostCallsCallControlIdActionsAnswer<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.calls>['actions']['answer']['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.calls>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.calls>['actions']['answer']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.calls>['actions']['answer']['post']>[0]
        options?: Parameters<ReturnType<typeof client.calls>['actions']['answer']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostCallsCallControlIdActionsAnswerKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.calls>['actions']['answer']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.calls>['actions']['answer']['post']>[0]
        options?: Parameters<ReturnType<typeof client.calls>['actions']['answer']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.calls>['actions']['answer']['post']>[0]
            options?: Parameters<ReturnType<typeof client.calls>['actions']['answer']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client
          .calls(params)
          .actions.answer.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostCallsCallControlIdActionsBridgeKey() {
  return ['calls', '/calls/{call_control_id}/actions/bridge', 'POST'] as const
}

export function usePostCallsCallControlIdActionsBridge<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.calls>['actions']['bridge']['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.calls>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.calls>['actions']['bridge']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.calls>['actions']['bridge']['post']>[0]
        options?: Parameters<ReturnType<typeof client.calls>['actions']['bridge']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostCallsCallControlIdActionsBridgeKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.calls>['actions']['bridge']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.calls>['actions']['bridge']['post']>[0]
        options?: Parameters<ReturnType<typeof client.calls>['actions']['bridge']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.calls>['actions']['bridge']['post']>[0]
            options?: Parameters<ReturnType<typeof client.calls>['actions']['bridge']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client
          .calls(params)
          .actions.bridge.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostCallsCallControlIdActionsEnqueueKey() {
  return ['calls', '/calls/{call_control_id}/actions/enqueue', 'POST'] as const
}

export function usePostCallsCallControlIdActionsEnqueue<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.calls>['actions']['enqueue']['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.calls>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.calls>['actions']['enqueue']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.calls>['actions']['enqueue']['post']>[0]
        options?: Parameters<ReturnType<typeof client.calls>['actions']['enqueue']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostCallsCallControlIdActionsEnqueueKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.calls>['actions']['enqueue']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.calls>['actions']['enqueue']['post']>[0]
        options?: Parameters<ReturnType<typeof client.calls>['actions']['enqueue']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.calls>['actions']['enqueue']['post']>[0]
            options?: Parameters<ReturnType<typeof client.calls>['actions']['enqueue']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client
          .calls(params)
          .actions.enqueue.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostCallsCallControlIdActionsForkStartKey() {
  return ['calls', '/calls/{call_control_id}/actions/fork_start', 'POST'] as const
}

export function usePostCallsCallControlIdActionsForkStart<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.calls>['actions']['fork_start']['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.calls>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.calls>['actions']['fork_start']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.calls>['actions']['fork_start']['post']>[0]
        options?: Parameters<ReturnType<typeof client.calls>['actions']['fork_start']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostCallsCallControlIdActionsForkStartKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.calls>['actions']['fork_start']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.calls>['actions']['fork_start']['post']>[0]
        options?: Parameters<ReturnType<typeof client.calls>['actions']['fork_start']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.calls>['actions']['fork_start']['post']>[0]
            options?: Parameters<
              ReturnType<typeof client.calls>['actions']['fork_start']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .calls(params)
          .actions.fork_start.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostCallsCallControlIdActionsForkStopKey() {
  return ['calls', '/calls/{call_control_id}/actions/fork_stop', 'POST'] as const
}

export function usePostCallsCallControlIdActionsForkStop<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.calls>['actions']['fork_stop']['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.calls>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.calls>['actions']['fork_stop']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.calls>['actions']['fork_stop']['post']>[0]
        options?: Parameters<ReturnType<typeof client.calls>['actions']['fork_stop']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostCallsCallControlIdActionsForkStopKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.calls>['actions']['fork_stop']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.calls>['actions']['fork_stop']['post']>[0]
        options?: Parameters<ReturnType<typeof client.calls>['actions']['fork_stop']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.calls>['actions']['fork_stop']['post']>[0]
            options?: Parameters<ReturnType<typeof client.calls>['actions']['fork_stop']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client
          .calls(params)
          .actions.fork_stop.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostCallsCallControlIdActionsGatherStopKey() {
  return ['calls', '/calls/{call_control_id}/actions/gather_stop', 'POST'] as const
}

export function usePostCallsCallControlIdActionsGatherStop<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.calls>['actions']['gather_stop']['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.calls>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.calls>['actions']['gather_stop']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.calls>['actions']['gather_stop']['post']>[0]
        options?: Parameters<ReturnType<typeof client.calls>['actions']['gather_stop']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostCallsCallControlIdActionsGatherStopKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.calls>['actions']['gather_stop']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.calls>['actions']['gather_stop']['post']>[0]
        options?: Parameters<ReturnType<typeof client.calls>['actions']['gather_stop']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.calls>['actions']['gather_stop']['post']>[0]
            options?: Parameters<
              ReturnType<typeof client.calls>['actions']['gather_stop']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .calls(params)
          .actions.gather_stop.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostCallsCallControlIdActionsGatherUsingAudioKey() {
  return ['calls', '/calls/{call_control_id}/actions/gather_using_audio', 'POST'] as const
}

export function usePostCallsCallControlIdActionsGatherUsingAudio<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.calls>['actions']['gather_using_audio']['post']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.calls>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.calls>['actions']['gather_using_audio']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<typeof client.calls>['actions']['gather_using_audio']['post']
        >[0]
        options?: Parameters<
          ReturnType<typeof client.calls>['actions']['gather_using_audio']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostCallsCallControlIdActionsGatherUsingAudioKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.calls>['actions']['gather_using_audio']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<typeof client.calls>['actions']['gather_using_audio']['post']
        >[0]
        options?: Parameters<
          ReturnType<typeof client.calls>['actions']['gather_using_audio']['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              ReturnType<typeof client.calls>['actions']['gather_using_audio']['post']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.calls>['actions']['gather_using_audio']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .calls(params)
          .actions.gather_using_audio.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostCallsCallControlIdActionsGatherUsingSpeakKey() {
  return ['calls', '/calls/{call_control_id}/actions/gather_using_speak', 'POST'] as const
}

export function usePostCallsCallControlIdActionsGatherUsingSpeak<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.calls>['actions']['gather_using_speak']['post']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.calls>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.calls>['actions']['gather_using_speak']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<typeof client.calls>['actions']['gather_using_speak']['post']
        >[0]
        options?: Parameters<
          ReturnType<typeof client.calls>['actions']['gather_using_speak']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostCallsCallControlIdActionsGatherUsingSpeakKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.calls>['actions']['gather_using_speak']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<typeof client.calls>['actions']['gather_using_speak']['post']
        >[0]
        options?: Parameters<
          ReturnType<typeof client.calls>['actions']['gather_using_speak']['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              ReturnType<typeof client.calls>['actions']['gather_using_speak']['post']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.calls>['actions']['gather_using_speak']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .calls(params)
          .actions.gather_using_speak.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostCallsCallControlIdActionsHangupKey() {
  return ['calls', '/calls/{call_control_id}/actions/hangup', 'POST'] as const
}

export function usePostCallsCallControlIdActionsHangup<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.calls>['actions']['hangup']['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.calls>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.calls>['actions']['hangup']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.calls>['actions']['hangup']['post']>[0]
        options?: Parameters<ReturnType<typeof client.calls>['actions']['hangup']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostCallsCallControlIdActionsHangupKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.calls>['actions']['hangup']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.calls>['actions']['hangup']['post']>[0]
        options?: Parameters<ReturnType<typeof client.calls>['actions']['hangup']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.calls>['actions']['hangup']['post']>[0]
            options?: Parameters<ReturnType<typeof client.calls>['actions']['hangup']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client
          .calls(params)
          .actions.hangup.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostCallsCallControlIdActionsLeaveQueueKey() {
  return ['calls', '/calls/{call_control_id}/actions/leave_queue', 'POST'] as const
}

export function usePostCallsCallControlIdActionsLeaveQueue<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.calls>['actions']['leave_queue']['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.calls>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.calls>['actions']['leave_queue']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.calls>['actions']['leave_queue']['post']>[0]
        options?: Parameters<ReturnType<typeof client.calls>['actions']['leave_queue']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostCallsCallControlIdActionsLeaveQueueKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.calls>['actions']['leave_queue']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.calls>['actions']['leave_queue']['post']>[0]
        options?: Parameters<ReturnType<typeof client.calls>['actions']['leave_queue']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.calls>['actions']['leave_queue']['post']>[0]
            options?: Parameters<
              ReturnType<typeof client.calls>['actions']['leave_queue']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .calls(params)
          .actions.leave_queue.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostCallsCallControlIdActionsPlaybackStartKey() {
  return ['calls', '/calls/{call_control_id}/actions/playback_start', 'POST'] as const
}

export function usePostCallsCallControlIdActionsPlaybackStart<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.calls>['actions']['playback_start']['post']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.calls>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.calls>['actions']['playback_start']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.calls>['actions']['playback_start']['post']>[0]
        options?: Parameters<
          ReturnType<typeof client.calls>['actions']['playback_start']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostCallsCallControlIdActionsPlaybackStartKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.calls>['actions']['playback_start']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.calls>['actions']['playback_start']['post']>[0]
        options?: Parameters<
          ReturnType<typeof client.calls>['actions']['playback_start']['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              ReturnType<typeof client.calls>['actions']['playback_start']['post']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.calls>['actions']['playback_start']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .calls(params)
          .actions.playback_start.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostCallsCallControlIdActionsPlaybackStopKey() {
  return ['calls', '/calls/{call_control_id}/actions/playback_stop', 'POST'] as const
}

export function usePostCallsCallControlIdActionsPlaybackStop<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.calls>['actions']['playback_stop']['post']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.calls>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.calls>['actions']['playback_stop']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.calls>['actions']['playback_stop']['post']>[0]
        options?: Parameters<ReturnType<typeof client.calls>['actions']['playback_stop']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostCallsCallControlIdActionsPlaybackStopKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.calls>['actions']['playback_stop']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.calls>['actions']['playback_stop']['post']>[0]
        options?: Parameters<ReturnType<typeof client.calls>['actions']['playback_stop']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.calls>['actions']['playback_stop']['post']>[0]
            options?: Parameters<
              ReturnType<typeof client.calls>['actions']['playback_stop']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .calls(params)
          .actions.playback_stop.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostCallsCallControlIdActionsRecordPauseKey() {
  return ['calls', '/calls/{call_control_id}/actions/record_pause', 'POST'] as const
}

export function usePostCallsCallControlIdActionsRecordPause<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.calls>['actions']['record_pause']['post']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.calls>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.calls>['actions']['record_pause']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.calls>['actions']['record_pause']['post']>[0]
        options?: Parameters<ReturnType<typeof client.calls>['actions']['record_pause']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostCallsCallControlIdActionsRecordPauseKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.calls>['actions']['record_pause']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.calls>['actions']['record_pause']['post']>[0]
        options?: Parameters<ReturnType<typeof client.calls>['actions']['record_pause']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.calls>['actions']['record_pause']['post']>[0]
            options?: Parameters<
              ReturnType<typeof client.calls>['actions']['record_pause']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .calls(params)
          .actions.record_pause.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostCallsCallControlIdActionsRecordResumeKey() {
  return ['calls', '/calls/{call_control_id}/actions/record_resume', 'POST'] as const
}

export function usePostCallsCallControlIdActionsRecordResume<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.calls>['actions']['record_resume']['post']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.calls>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.calls>['actions']['record_resume']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.calls>['actions']['record_resume']['post']>[0]
        options?: Parameters<ReturnType<typeof client.calls>['actions']['record_resume']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostCallsCallControlIdActionsRecordResumeKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.calls>['actions']['record_resume']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.calls>['actions']['record_resume']['post']>[0]
        options?: Parameters<ReturnType<typeof client.calls>['actions']['record_resume']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.calls>['actions']['record_resume']['post']>[0]
            options?: Parameters<
              ReturnType<typeof client.calls>['actions']['record_resume']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .calls(params)
          .actions.record_resume.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostCallsCallControlIdActionsRecordStartKey() {
  return ['calls', '/calls/{call_control_id}/actions/record_start', 'POST'] as const
}

export function usePostCallsCallControlIdActionsRecordStart<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.calls>['actions']['record_start']['post']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.calls>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.calls>['actions']['record_start']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.calls>['actions']['record_start']['post']>[0]
        options?: Parameters<ReturnType<typeof client.calls>['actions']['record_start']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostCallsCallControlIdActionsRecordStartKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.calls>['actions']['record_start']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.calls>['actions']['record_start']['post']>[0]
        options?: Parameters<ReturnType<typeof client.calls>['actions']['record_start']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.calls>['actions']['record_start']['post']>[0]
            options?: Parameters<
              ReturnType<typeof client.calls>['actions']['record_start']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .calls(params)
          .actions.record_start.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostCallsCallControlIdActionsRecordStopKey() {
  return ['calls', '/calls/{call_control_id}/actions/record_stop', 'POST'] as const
}

export function usePostCallsCallControlIdActionsRecordStop<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.calls>['actions']['record_stop']['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.calls>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.calls>['actions']['record_stop']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.calls>['actions']['record_stop']['post']>[0]
        options?: Parameters<ReturnType<typeof client.calls>['actions']['record_stop']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostCallsCallControlIdActionsRecordStopKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.calls>['actions']['record_stop']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.calls>['actions']['record_stop']['post']>[0]
        options?: Parameters<ReturnType<typeof client.calls>['actions']['record_stop']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.calls>['actions']['record_stop']['post']>[0]
            options?: Parameters<
              ReturnType<typeof client.calls>['actions']['record_stop']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .calls(params)
          .actions.record_stop.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostCallsCallControlIdActionsReferKey() {
  return ['calls', '/calls/{call_control_id}/actions/refer', 'POST'] as const
}

export function usePostCallsCallControlIdActionsRefer<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.calls>['actions']['refer']['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.calls>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.calls>['actions']['refer']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.calls>['actions']['refer']['post']>[0]
        options?: Parameters<ReturnType<typeof client.calls>['actions']['refer']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostCallsCallControlIdActionsReferKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.calls>['actions']['refer']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.calls>['actions']['refer']['post']>[0]
        options?: Parameters<ReturnType<typeof client.calls>['actions']['refer']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.calls>['actions']['refer']['post']>[0]
            options?: Parameters<ReturnType<typeof client.calls>['actions']['refer']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.calls(params).actions.refer.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostCallsCallControlIdActionsRejectKey() {
  return ['calls', '/calls/{call_control_id}/actions/reject', 'POST'] as const
}

export function usePostCallsCallControlIdActionsReject<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.calls>['actions']['reject']['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.calls>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.calls>['actions']['reject']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.calls>['actions']['reject']['post']>[0]
        options?: Parameters<ReturnType<typeof client.calls>['actions']['reject']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostCallsCallControlIdActionsRejectKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.calls>['actions']['reject']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.calls>['actions']['reject']['post']>[0]
        options?: Parameters<ReturnType<typeof client.calls>['actions']['reject']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.calls>['actions']['reject']['post']>[0]
            options?: Parameters<ReturnType<typeof client.calls>['actions']['reject']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client
          .calls(params)
          .actions.reject.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostCallsCallControlIdActionsSendDtmfKey() {
  return ['calls', '/calls/{call_control_id}/actions/send_dtmf', 'POST'] as const
}

export function usePostCallsCallControlIdActionsSendDtmf<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.calls>['actions']['send_dtmf']['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.calls>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.calls>['actions']['send_dtmf']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.calls>['actions']['send_dtmf']['post']>[0]
        options?: Parameters<ReturnType<typeof client.calls>['actions']['send_dtmf']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostCallsCallControlIdActionsSendDtmfKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.calls>['actions']['send_dtmf']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.calls>['actions']['send_dtmf']['post']>[0]
        options?: Parameters<ReturnType<typeof client.calls>['actions']['send_dtmf']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.calls>['actions']['send_dtmf']['post']>[0]
            options?: Parameters<ReturnType<typeof client.calls>['actions']['send_dtmf']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client
          .calls(params)
          .actions.send_dtmf.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostCallsCallControlIdActionsSpeakKey() {
  return ['calls', '/calls/{call_control_id}/actions/speak', 'POST'] as const
}

export function usePostCallsCallControlIdActionsSpeak<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.calls>['actions']['speak']['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.calls>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.calls>['actions']['speak']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.calls>['actions']['speak']['post']>[0]
        options?: Parameters<ReturnType<typeof client.calls>['actions']['speak']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostCallsCallControlIdActionsSpeakKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.calls>['actions']['speak']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.calls>['actions']['speak']['post']>[0]
        options?: Parameters<ReturnType<typeof client.calls>['actions']['speak']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.calls>['actions']['speak']['post']>[0]
            options?: Parameters<ReturnType<typeof client.calls>['actions']['speak']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.calls(params).actions.speak.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostCallsCallControlIdActionsTranscriptionStartKey() {
  return ['calls', '/calls/{call_control_id}/actions/transcription_start', 'POST'] as const
}

export function usePostCallsCallControlIdActionsTranscriptionStart<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.calls>['actions']['transcription_start']['post']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.calls>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.calls>['actions']['transcription_start']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<typeof client.calls>['actions']['transcription_start']['post']
        >[0]
        options?: Parameters<
          ReturnType<typeof client.calls>['actions']['transcription_start']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostCallsCallControlIdActionsTranscriptionStartKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.calls>['actions']['transcription_start']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<typeof client.calls>['actions']['transcription_start']['post']
        >[0]
        options?: Parameters<
          ReturnType<typeof client.calls>['actions']['transcription_start']['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              ReturnType<typeof client.calls>['actions']['transcription_start']['post']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.calls>['actions']['transcription_start']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .calls(params)
          .actions.transcription_start.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostCallsCallControlIdActionsTranscriptionStopKey() {
  return ['calls', '/calls/{call_control_id}/actions/transcription_stop', 'POST'] as const
}

export function usePostCallsCallControlIdActionsTranscriptionStop<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.calls>['actions']['transcription_stop']['post']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.calls>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.calls>['actions']['transcription_stop']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<typeof client.calls>['actions']['transcription_stop']['post']
        >[0]
        options?: Parameters<
          ReturnType<typeof client.calls>['actions']['transcription_stop']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostCallsCallControlIdActionsTranscriptionStopKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.calls>['actions']['transcription_stop']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<typeof client.calls>['actions']['transcription_stop']['post']
        >[0]
        options?: Parameters<
          ReturnType<typeof client.calls>['actions']['transcription_stop']['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              ReturnType<typeof client.calls>['actions']['transcription_stop']['post']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.calls>['actions']['transcription_stop']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .calls(params)
          .actions.transcription_stop.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostCallsCallControlIdActionsTransferKey() {
  return ['calls', '/calls/{call_control_id}/actions/transfer', 'POST'] as const
}

export function usePostCallsCallControlIdActionsTransfer<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.calls>['actions']['transfer']['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.calls>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.calls>['actions']['transfer']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.calls>['actions']['transfer']['post']>[0]
        options?: Parameters<ReturnType<typeof client.calls>['actions']['transfer']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostCallsCallControlIdActionsTransferKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.calls>['actions']['transfer']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.calls>['actions']['transfer']['post']>[0]
        options?: Parameters<ReturnType<typeof client.calls>['actions']['transfer']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.calls>['actions']['transfer']['post']>[0]
            options?: Parameters<ReturnType<typeof client.calls>['actions']['transfer']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client
          .calls(params)
          .actions.transfer.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetCommentsKey(options: Parameters<typeof client.comments.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['comments', '/comments', keyArgs] as const
}

export function useGetComments<
  TError = Exclude<Awaited<ReturnType<typeof client.comments.get>>['error'], null>,
>(options: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.comments.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.comments.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetCommentsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.comments.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.comments.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetComments<
  TError = Exclude<Awaited<ReturnType<typeof client.comments.get>>['error'], null>,
>(options: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.comments.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.comments.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetCommentsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.comments.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.comments.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostCommentsKey() {
  return ['comments', '/comments', 'POST'] as const
}

export function usePostComments<
  TError = Exclude<Awaited<ReturnType<typeof client.comments.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.comments.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.comments.post>[0]
      options?: Parameters<typeof client.comments.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostCommentsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.comments.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.comments.post>[0]
        options?: Parameters<typeof client.comments.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.comments.post>[0]
            options?: Parameters<typeof client.comments.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.comments.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetCommentsIdKey(params: Parameters<typeof client.comments>[0]) {
  return ['comments', '/comments/{id}', params] as const
}

export function useGetCommentsId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.comments>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.comments>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.comments>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.comments>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetCommentsIdKey(params) : customKey) : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.comments>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.comments(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetCommentsId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.comments>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.comments>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.comments>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.comments>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetCommentsIdKey(params) : customKey) : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.comments>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.comments(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPatchCommentsIdReadKey() {
  return ['comments', '/comments/{id}/read', 'PATCH'] as const
}

export function usePatchCommentsIdRead<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.comments>['read']['patch']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.comments>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.comments>['read']['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.comments>['read']['patch']>[0]
        options?: Parameters<ReturnType<typeof client.comments>['read']['patch']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPatchCommentsIdReadKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.comments>['read']['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.comments>['read']['patch']>[0]
        options?: Parameters<ReturnType<typeof client.comments>['read']['patch']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.comments>['read']['patch']>[0]
            options?: Parameters<ReturnType<typeof client.comments>['read']['patch']>[1]
          }
        },
      ) => {
        const { data, error } = await client.comments(params).read.patch(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetConferencesKey(options?: Parameters<typeof client.conferences.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['conferences', '/conferences', keyArgs] as const
}

export function useGetConferences<
  TError = Exclude<Awaited<ReturnType<typeof client.conferences.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.conferences.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.conferences.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetConferencesKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.conferences.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.conferences.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetConferences<
  TError = Exclude<Awaited<ReturnType<typeof client.conferences.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.conferences.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.conferences.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetConferencesKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.conferences.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.conferences.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostConferencesKey() {
  return ['conferences', '/conferences', 'POST'] as const
}

export function usePostConferences<
  TError = Exclude<Awaited<ReturnType<typeof client.conferences.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.conferences.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.conferences.post>[0]
      options?: Parameters<typeof client.conferences.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostConferencesKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.conferences.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.conferences.post>[0]
        options?: Parameters<typeof client.conferences.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.conferences.post>[0]
            options?: Parameters<typeof client.conferences.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.conferences.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetConferencesConferenceIdParticipantsKey(
  params: Parameters<typeof client.conferences>[0],
  options?: Parameters<ReturnType<typeof client.conferences>['participants']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['conferences', '/conferences/{conference_id}/participants', params, keyArgs] as const
}

export function useGetConferencesConferenceIdParticipants<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.conferences>['participants']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.conferences>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.conferences>['participants']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.conferences>['participants']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetConferencesConferenceIdParticipantsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.conferences>['participants']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.conferences(params).participants.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetConferencesConferenceIdParticipants<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.conferences>['participants']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.conferences>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.conferences>['participants']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.conferences>['participants']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetConferencesConferenceIdParticipantsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.conferences>['participants']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.conferences(params).participants.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetConferencesIdKey(params: Parameters<typeof client.conferences>[0]) {
  return ['conferences', '/conferences/{id}', params] as const
}

export function useGetConferencesId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.conferences>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.conferences>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.conferences>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.conferences>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetConferencesIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.conferences>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.conferences(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetConferencesId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.conferences>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.conferences>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.conferences>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.conferences>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetConferencesIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.conferences>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.conferences(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostConferencesIdActionsDialParticipantKey() {
  return ['conferences', '/conferences/{id}/actions/dial_participant', 'POST'] as const
}

export function usePostConferencesIdActionsDialParticipant<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.conferences>['actions']['dial_participant']['post']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.conferences>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.conferences>['actions']['dial_participant']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<typeof client.conferences>['actions']['dial_participant']['post']
        >[0]
        options?: Parameters<
          ReturnType<typeof client.conferences>['actions']['dial_participant']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostConferencesIdActionsDialParticipantKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.conferences>['actions']['dial_participant']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<typeof client.conferences>['actions']['dial_participant']['post']
        >[0]
        options?: Parameters<
          ReturnType<typeof client.conferences>['actions']['dial_participant']['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              ReturnType<typeof client.conferences>['actions']['dial_participant']['post']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.conferences>['actions']['dial_participant']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .conferences(params)
          .actions.dial_participant.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostConferencesIdActionsHoldKey() {
  return ['conferences', '/conferences/{id}/actions/hold', 'POST'] as const
}

export function usePostConferencesIdActionsHold<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.conferences>['actions']['hold']['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.conferences>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.conferences>['actions']['hold']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.conferences>['actions']['hold']['post']>[0]
        options?: Parameters<ReturnType<typeof client.conferences>['actions']['hold']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostConferencesIdActionsHoldKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.conferences>['actions']['hold']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.conferences>['actions']['hold']['post']>[0]
        options?: Parameters<ReturnType<typeof client.conferences>['actions']['hold']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.conferences>['actions']['hold']['post']>[0]
            options?: Parameters<
              ReturnType<typeof client.conferences>['actions']['hold']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .conferences(params)
          .actions.hold.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostConferencesIdActionsJoinKey() {
  return ['conferences', '/conferences/{id}/actions/join', 'POST'] as const
}

export function usePostConferencesIdActionsJoin<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.conferences>['actions']['join']['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.conferences>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.conferences>['actions']['join']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.conferences>['actions']['join']['post']>[0]
        options?: Parameters<ReturnType<typeof client.conferences>['actions']['join']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostConferencesIdActionsJoinKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.conferences>['actions']['join']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.conferences>['actions']['join']['post']>[0]
        options?: Parameters<ReturnType<typeof client.conferences>['actions']['join']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.conferences>['actions']['join']['post']>[0]
            options?: Parameters<
              ReturnType<typeof client.conferences>['actions']['join']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .conferences(params)
          .actions.join.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostConferencesIdActionsLeaveKey() {
  return ['conferences', '/conferences/{id}/actions/leave', 'POST'] as const
}

export function usePostConferencesIdActionsLeave<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.conferences>['actions']['leave']['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.conferences>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.conferences>['actions']['leave']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.conferences>['actions']['leave']['post']>[0]
        options?: Parameters<ReturnType<typeof client.conferences>['actions']['leave']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostConferencesIdActionsLeaveKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.conferences>['actions']['leave']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.conferences>['actions']['leave']['post']>[0]
        options?: Parameters<ReturnType<typeof client.conferences>['actions']['leave']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.conferences>['actions']['leave']['post']>[0]
            options?: Parameters<
              ReturnType<typeof client.conferences>['actions']['leave']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .conferences(params)
          .actions.leave.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostConferencesIdActionsMuteKey() {
  return ['conferences', '/conferences/{id}/actions/mute', 'POST'] as const
}

export function usePostConferencesIdActionsMute<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.conferences>['actions']['mute']['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.conferences>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.conferences>['actions']['mute']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.conferences>['actions']['mute']['post']>[0]
        options?: Parameters<ReturnType<typeof client.conferences>['actions']['mute']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostConferencesIdActionsMuteKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.conferences>['actions']['mute']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.conferences>['actions']['mute']['post']>[0]
        options?: Parameters<ReturnType<typeof client.conferences>['actions']['mute']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.conferences>['actions']['mute']['post']>[0]
            options?: Parameters<
              ReturnType<typeof client.conferences>['actions']['mute']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .conferences(params)
          .actions.mute.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostConferencesIdActionsPlayKey() {
  return ['conferences', '/conferences/{id}/actions/play', 'POST'] as const
}

export function usePostConferencesIdActionsPlay<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.conferences>['actions']['play']['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.conferences>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.conferences>['actions']['play']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.conferences>['actions']['play']['post']>[0]
        options?: Parameters<ReturnType<typeof client.conferences>['actions']['play']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostConferencesIdActionsPlayKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.conferences>['actions']['play']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.conferences>['actions']['play']['post']>[0]
        options?: Parameters<ReturnType<typeof client.conferences>['actions']['play']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.conferences>['actions']['play']['post']>[0]
            options?: Parameters<
              ReturnType<typeof client.conferences>['actions']['play']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .conferences(params)
          .actions.play.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostConferencesIdActionsRecordStartKey() {
  return ['conferences', '/conferences/{id}/actions/record_start', 'POST'] as const
}

export function usePostConferencesIdActionsRecordStart<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.conferences>['actions']['record_start']['post']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.conferences>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.conferences>['actions']['record_start']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<typeof client.conferences>['actions']['record_start']['post']
        >[0]
        options?: Parameters<
          ReturnType<typeof client.conferences>['actions']['record_start']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostConferencesIdActionsRecordStartKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.conferences>['actions']['record_start']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<typeof client.conferences>['actions']['record_start']['post']
        >[0]
        options?: Parameters<
          ReturnType<typeof client.conferences>['actions']['record_start']['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              ReturnType<typeof client.conferences>['actions']['record_start']['post']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.conferences>['actions']['record_start']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .conferences(params)
          .actions.record_start.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostConferencesIdActionsRecordStopKey() {
  return ['conferences', '/conferences/{id}/actions/record_stop', 'POST'] as const
}

export function usePostConferencesIdActionsRecordStop<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.conferences>['actions']['record_stop']['post']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.conferences>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.conferences>['actions']['record_stop']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.conferences>['actions']['record_stop']['post']>[0]
        options?: Parameters<
          ReturnType<typeof client.conferences>['actions']['record_stop']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostConferencesIdActionsRecordStopKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.conferences>['actions']['record_stop']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.conferences>['actions']['record_stop']['post']>[0]
        options?: Parameters<
          ReturnType<typeof client.conferences>['actions']['record_stop']['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              ReturnType<typeof client.conferences>['actions']['record_stop']['post']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.conferences>['actions']['record_stop']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .conferences(params)
          .actions.record_stop.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostConferencesIdActionsSpeakKey() {
  return ['conferences', '/conferences/{id}/actions/speak', 'POST'] as const
}

export function usePostConferencesIdActionsSpeak<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.conferences>['actions']['speak']['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.conferences>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.conferences>['actions']['speak']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.conferences>['actions']['speak']['post']>[0]
        options?: Parameters<ReturnType<typeof client.conferences>['actions']['speak']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostConferencesIdActionsSpeakKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.conferences>['actions']['speak']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.conferences>['actions']['speak']['post']>[0]
        options?: Parameters<ReturnType<typeof client.conferences>['actions']['speak']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.conferences>['actions']['speak']['post']>[0]
            options?: Parameters<
              ReturnType<typeof client.conferences>['actions']['speak']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .conferences(params)
          .actions.speak.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostConferencesIdActionsStopKey() {
  return ['conferences', '/conferences/{id}/actions/stop', 'POST'] as const
}

export function usePostConferencesIdActionsStop<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.conferences>['actions']['stop']['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.conferences>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.conferences>['actions']['stop']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.conferences>['actions']['stop']['post']>[0]
        options?: Parameters<ReturnType<typeof client.conferences>['actions']['stop']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostConferencesIdActionsStopKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.conferences>['actions']['stop']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.conferences>['actions']['stop']['post']>[0]
        options?: Parameters<ReturnType<typeof client.conferences>['actions']['stop']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.conferences>['actions']['stop']['post']>[0]
            options?: Parameters<
              ReturnType<typeof client.conferences>['actions']['stop']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .conferences(params)
          .actions.stop.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostConferencesIdActionsUnholdKey() {
  return ['conferences', '/conferences/{id}/actions/unhold', 'POST'] as const
}

export function usePostConferencesIdActionsUnhold<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.conferences>['actions']['unhold']['post']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.conferences>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.conferences>['actions']['unhold']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.conferences>['actions']['unhold']['post']>[0]
        options?: Parameters<ReturnType<typeof client.conferences>['actions']['unhold']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostConferencesIdActionsUnholdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.conferences>['actions']['unhold']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.conferences>['actions']['unhold']['post']>[0]
        options?: Parameters<ReturnType<typeof client.conferences>['actions']['unhold']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.conferences>['actions']['unhold']['post']>[0]
            options?: Parameters<
              ReturnType<typeof client.conferences>['actions']['unhold']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .conferences(params)
          .actions.unhold.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostConferencesIdActionsUnmuteKey() {
  return ['conferences', '/conferences/{id}/actions/unmute', 'POST'] as const
}

export function usePostConferencesIdActionsUnmute<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.conferences>['actions']['unmute']['post']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.conferences>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.conferences>['actions']['unmute']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.conferences>['actions']['unmute']['post']>[0]
        options?: Parameters<ReturnType<typeof client.conferences>['actions']['unmute']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostConferencesIdActionsUnmuteKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.conferences>['actions']['unmute']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.conferences>['actions']['unmute']['post']>[0]
        options?: Parameters<ReturnType<typeof client.conferences>['actions']['unmute']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.conferences>['actions']['unmute']['post']>[0]
            options?: Parameters<
              ReturnType<typeof client.conferences>['actions']['unmute']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .conferences(params)
          .actions.unmute.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostConferencesIdActionsUpdateKey() {
  return ['conferences', '/conferences/{id}/actions/update', 'POST'] as const
}

export function usePostConferencesIdActionsUpdate<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.conferences>['actions']['update']['post']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.conferences>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.conferences>['actions']['update']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.conferences>['actions']['update']['post']>[0]
        options?: Parameters<ReturnType<typeof client.conferences>['actions']['update']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostConferencesIdActionsUpdateKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.conferences>['actions']['update']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.conferences>['actions']['update']['post']>[0]
        options?: Parameters<ReturnType<typeof client.conferences>['actions']['update']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.conferences>['actions']['update']['post']>[0]
            options?: Parameters<
              ReturnType<typeof client.conferences>['actions']['update']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .conferences(params)
          .actions.update.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetConnectionsKey(options?: Parameters<typeof client.connections.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['connections', '/connections', keyArgs] as const
}

export function useGetConnections<
  TError = Exclude<Awaited<ReturnType<typeof client.connections.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.connections.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.connections.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetConnectionsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.connections.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.connections.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetConnections<
  TError = Exclude<Awaited<ReturnType<typeof client.connections.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.connections.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.connections.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetConnectionsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.connections.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.connections.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetConnectionsIdKey(params: Parameters<typeof client.connections>[0]) {
  return ['connections', '/connections/{id}', params] as const
}

export function useGetConnectionsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.connections>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.connections>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.connections>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.connections>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetConnectionsIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.connections>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.connections(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetConnectionsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.connections>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.connections>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.connections>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.connections>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetConnectionsIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.connections>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.connections(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetCredentialConnectionsKey(
  options?: Parameters<typeof client.credential_connections.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['credential_connections', '/credential_connections', keyArgs] as const
}

export function useGetCredentialConnections<
  TError = Exclude<Awaited<ReturnType<typeof client.credential_connections.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.credential_connections.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.credential_connections.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetCredentialConnectionsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<typeof client.credential_connections.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.credential_connections.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetCredentialConnections<
  TError = Exclude<Awaited<ReturnType<typeof client.credential_connections.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.credential_connections.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.credential_connections.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetCredentialConnectionsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<typeof client.credential_connections.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.credential_connections.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostCredentialConnectionsKey() {
  return ['credential_connections', '/credential_connections', 'POST'] as const
}

export function usePostCredentialConnections<
  TError = Exclude<Awaited<ReturnType<typeof client.credential_connections.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.credential_connections.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.credential_connections.post>[0]
      options?: Parameters<typeof client.credential_connections.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostCredentialConnectionsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.credential_connections.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.credential_connections.post>[0]
        options?: Parameters<typeof client.credential_connections.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.credential_connections.post>[0]
            options?: Parameters<typeof client.credential_connections.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.credential_connections.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetCredentialConnectionsIdKey(
  params: Parameters<typeof client.credential_connections>[0],
) {
  return ['credential_connections', '/credential_connections/{id}', params] as const
}

export function useGetCredentialConnectionsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.credential_connections>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.credential_connections>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.credential_connections>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.credential_connections>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetCredentialConnectionsIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.credential_connections>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.credential_connections(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetCredentialConnectionsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.credential_connections>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.credential_connections>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.credential_connections>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.credential_connections>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetCredentialConnectionsIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.credential_connections>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.credential_connections(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getDeleteCredentialConnectionsIdKey() {
  return ['credential_connections', '/credential_connections/{id}', 'DELETE'] as const
}

export function useDeleteCredentialConnectionsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.credential_connections>['delete']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.credential_connections>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.credential_connections>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.credential_connections>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.credential_connections>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteCredentialConnectionsIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.credential_connections>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.credential_connections>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.credential_connections>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.credential_connections>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.credential_connections>['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client
          .credential_connections(params)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPatchCredentialConnectionsIdKey() {
  return ['credential_connections', '/credential_connections/{id}', 'PATCH'] as const
}

export function usePatchCredentialConnectionsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.credential_connections>['patch']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.credential_connections>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.credential_connections>['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.credential_connections>['patch']>[0]
        options?: Parameters<ReturnType<typeof client.credential_connections>['patch']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPatchCredentialConnectionsIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.credential_connections>['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.credential_connections>['patch']>[0]
        options?: Parameters<ReturnType<typeof client.credential_connections>['patch']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.credential_connections>['patch']>[0]
            options?: Parameters<ReturnType<typeof client.credential_connections>['patch']>[1]
          }
        },
      ) => {
        const { data, error } = await client
          .credential_connections(params)
          .patch(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetDetailRecordsKey(options: Parameters<typeof client.detail_records.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['detail_records', '/detail_records', keyArgs] as const
}

export function useGetDetailRecords<
  TError = Exclude<Awaited<ReturnType<typeof client.detail_records.get>>['error'], null>,
>(options: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.detail_records.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.detail_records.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetDetailRecordsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.detail_records.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.detail_records.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetDetailRecords<
  TError = Exclude<Awaited<ReturnType<typeof client.detail_records.get>>['error'], null>,
>(options: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.detail_records.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.detail_records.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetDetailRecordsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.detail_records.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.detail_records.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetDocumentLinksKey(options?: Parameters<typeof client.document_links.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['document_links', '/document_links', keyArgs] as const
}

export function useGetDocumentLinks<
  TError = Exclude<Awaited<ReturnType<typeof client.document_links.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.document_links.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.document_links.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetDocumentLinksKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.document_links.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.document_links.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetDocumentLinks<
  TError = Exclude<Awaited<ReturnType<typeof client.document_links.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.document_links.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.document_links.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetDocumentLinksKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.document_links.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.document_links.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetDocumentsKey(options?: Parameters<typeof client.documents.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['documents', '/documents', keyArgs] as const
}

export function useGetDocuments<
  TError = Exclude<Awaited<ReturnType<typeof client.documents.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.documents.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.documents.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetDocumentsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.documents.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.documents.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetDocuments<
  TError = Exclude<Awaited<ReturnType<typeof client.documents.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.documents.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.documents.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetDocumentsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.documents.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.documents.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostDocumentsKey() {
  return ['documents', '/documents', 'POST'] as const
}

export function usePostDocuments<
  TError = Exclude<Awaited<ReturnType<typeof client.documents.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.documents.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.documents.post>[0]
      options?: Parameters<typeof client.documents.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostDocumentsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.documents.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.documents.post>[0]
        options?: Parameters<typeof client.documents.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.documents.post>[0]
            options?: Parameters<typeof client.documents.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.documents.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetDocumentsIdKey(params: Parameters<typeof client.documents>[0]) {
  return ['documents', '/documents/{id}', params] as const
}

export function useGetDocumentsId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.documents>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.documents>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.documents>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.documents>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetDocumentsIdKey(params) : customKey) : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.documents>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.documents(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetDocumentsId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.documents>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.documents>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.documents>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.documents>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetDocumentsIdKey(params) : customKey) : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.documents>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.documents(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getDeleteDocumentsIdKey() {
  return ['documents', '/documents/{id}', 'DELETE'] as const
}

export function useDeleteDocumentsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.documents>['delete']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.documents>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.documents>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.documents>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.documents>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteDocumentsIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.documents>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.documents>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.documents>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.documents>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.documents>['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client.documents(params).delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPatchDocumentsIdKey() {
  return ['documents', '/documents/{id}', 'PATCH'] as const
}

export function usePatchDocumentsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.documents>['patch']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.documents>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.documents>['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.documents>['patch']>[0]
        options?: Parameters<ReturnType<typeof client.documents>['patch']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPatchDocumentsIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.documents>['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.documents>['patch']>[0]
        options?: Parameters<ReturnType<typeof client.documents>['patch']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.documents>['patch']>[0]
            options?: Parameters<ReturnType<typeof client.documents>['patch']>[1]
          }
        },
      ) => {
        const { data, error } = await client.documents(params).patch(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetDocumentsIdDownloadKey(params: Parameters<typeof client.documents>[0]) {
  return ['documents', '/documents/{id}/download', params] as const
}

export function useGetDocumentsIdDownload<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.documents>['download']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.documents>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.documents>['download']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.documents>['download']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetDocumentsIdDownloadKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.documents>['download']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.documents(params).download.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetDocumentsIdDownload<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.documents>['download']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.documents>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.documents>['download']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.documents>['download']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetDocumentsIdDownloadKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.documents>['download']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.documents(params).download.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetFaxApplicationsKey(
  options?: Parameters<typeof client.fax_applications.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['fax_applications', '/fax_applications', keyArgs] as const
}

export function useGetFaxApplications<
  TError = Exclude<Awaited<ReturnType<typeof client.fax_applications.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.fax_applications.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.fax_applications.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetFaxApplicationsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.fax_applications.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.fax_applications.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetFaxApplications<
  TError = Exclude<Awaited<ReturnType<typeof client.fax_applications.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.fax_applications.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.fax_applications.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetFaxApplicationsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.fax_applications.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.fax_applications.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostFaxApplicationsKey() {
  return ['fax_applications', '/fax_applications', 'POST'] as const
}

export function usePostFaxApplications<
  TError = Exclude<Awaited<ReturnType<typeof client.fax_applications.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.fax_applications.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.fax_applications.post>[0]
      options?: Parameters<typeof client.fax_applications.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostFaxApplicationsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.fax_applications.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.fax_applications.post>[0]
        options?: Parameters<typeof client.fax_applications.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.fax_applications.post>[0]
            options?: Parameters<typeof client.fax_applications.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.fax_applications.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetFaxApplicationsIdKey(params: Parameters<typeof client.fax_applications>[0]) {
  return ['fax_applications', '/fax_applications/{id}', params] as const
}

export function useGetFaxApplicationsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.fax_applications>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.fax_applications>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.fax_applications>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.fax_applications>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetFaxApplicationsIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.fax_applications>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.fax_applications(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetFaxApplicationsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.fax_applications>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.fax_applications>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.fax_applications>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.fax_applications>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetFaxApplicationsIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.fax_applications>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.fax_applications(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getDeleteFaxApplicationsIdKey() {
  return ['fax_applications', '/fax_applications/{id}', 'DELETE'] as const
}

export function useDeleteFaxApplicationsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.fax_applications>['delete']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.fax_applications>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.fax_applications>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.fax_applications>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.fax_applications>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteFaxApplicationsIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.fax_applications>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.fax_applications>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.fax_applications>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.fax_applications>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.fax_applications>['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client.fax_applications(params).delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPatchFaxApplicationsIdKey() {
  return ['fax_applications', '/fax_applications/{id}', 'PATCH'] as const
}

export function usePatchFaxApplicationsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.fax_applications>['patch']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.fax_applications>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.fax_applications>['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.fax_applications>['patch']>[0]
        options?: Parameters<ReturnType<typeof client.fax_applications>['patch']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPatchFaxApplicationsIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.fax_applications>['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.fax_applications>['patch']>[0]
        options?: Parameters<ReturnType<typeof client.fax_applications>['patch']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.fax_applications>['patch']>[0]
            options?: Parameters<ReturnType<typeof client.fax_applications>['patch']>[1]
          }
        },
      ) => {
        const { data, error } = await client.fax_applications(params).patch(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetFaxesKey(options?: Parameters<typeof client.faxes.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['faxes', '/faxes', keyArgs] as const
}

export function useGetFaxes<
  TError = Exclude<Awaited<ReturnType<typeof client.faxes.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.faxes.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.faxes.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetFaxesKey(clientOptions) : customKey) : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.faxes.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.faxes.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetFaxes<
  TError = Exclude<Awaited<ReturnType<typeof client.faxes.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.faxes.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.faxes.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetFaxesKey(clientOptions) : customKey) : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.faxes.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.faxes.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostFaxesKey() {
  return ['faxes', '/faxes', 'POST'] as const
}

export function usePostFaxes<
  TError = Exclude<Awaited<ReturnType<typeof client.faxes.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.faxes.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.faxes.post>[0]
      options?: Parameters<typeof client.faxes.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostFaxesKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.faxes.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.faxes.post>[0]
        options?: Parameters<typeof client.faxes.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.faxes.post>[0]
            options?: Parameters<typeof client.faxes.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.faxes.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetFaxesIdKey(params: Parameters<typeof client.faxes>[0]) {
  return ['faxes', '/faxes/{id}', params] as const
}

export function useGetFaxesId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.faxes>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.faxes>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<Awaited<ReturnType<ReturnType<typeof client.faxes>['get']>>, { error: null }>['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.faxes>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetFaxesIdKey(params) : customKey) : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<ReturnType<typeof client.faxes>['get']>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.faxes(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetFaxesId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.faxes>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.faxes>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<Awaited<ReturnType<ReturnType<typeof client.faxes>['get']>>, { error: null }>['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.faxes>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetFaxesIdKey(params) : customKey) : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<ReturnType<typeof client.faxes>['get']>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.faxes(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getDeleteFaxesIdKey() {
  return ['faxes', '/faxes/{id}', 'DELETE'] as const
}

export function useDeleteFaxesId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.faxes>['delete']>>['error'], null>,
>(
  params: Parameters<typeof client.faxes>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.faxes>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.faxes>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.faxes>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteFaxesIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.faxes>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.faxes>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.faxes>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.faxes>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.faxes>['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client.faxes(params).delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostFaxesIdActionsRefreshKey() {
  return ['faxes', '/faxes/{id}/actions/refresh', 'POST'] as const
}

export function usePostFaxesIdActionsRefresh<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.faxes>['actions']['refresh']['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.faxes>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.faxes>['actions']['refresh']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.faxes>['actions']['refresh']['post']>[0]
        options?: Parameters<ReturnType<typeof client.faxes>['actions']['refresh']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostFaxesIdActionsRefreshKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.faxes>['actions']['refresh']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.faxes>['actions']['refresh']['post']>[0]
        options?: Parameters<ReturnType<typeof client.faxes>['actions']['refresh']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.faxes>['actions']['refresh']['post']>[0]
            options?: Parameters<ReturnType<typeof client.faxes>['actions']['refresh']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client
          .faxes(params)
          .actions.refresh.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetFqdnConnectionsKey(
  options?: Parameters<typeof client.fqdn_connections.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['fqdn_connections', '/fqdn_connections', keyArgs] as const
}

export function useGetFqdnConnections<
  TError = Exclude<Awaited<ReturnType<typeof client.fqdn_connections.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.fqdn_connections.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.fqdn_connections.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetFqdnConnectionsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.fqdn_connections.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.fqdn_connections.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetFqdnConnections<
  TError = Exclude<Awaited<ReturnType<typeof client.fqdn_connections.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.fqdn_connections.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.fqdn_connections.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetFqdnConnectionsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.fqdn_connections.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.fqdn_connections.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostFqdnConnectionsKey() {
  return ['fqdn_connections', '/fqdn_connections', 'POST'] as const
}

export function usePostFqdnConnections<
  TError = Exclude<Awaited<ReturnType<typeof client.fqdn_connections.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.fqdn_connections.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.fqdn_connections.post>[0]
      options?: Parameters<typeof client.fqdn_connections.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostFqdnConnectionsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.fqdn_connections.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.fqdn_connections.post>[0]
        options?: Parameters<typeof client.fqdn_connections.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.fqdn_connections.post>[0]
            options?: Parameters<typeof client.fqdn_connections.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.fqdn_connections.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetFqdnConnectionsIdKey(params: Parameters<typeof client.fqdn_connections>[0]) {
  return ['fqdn_connections', '/fqdn_connections/{id}', params] as const
}

export function useGetFqdnConnectionsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.fqdn_connections>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.fqdn_connections>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.fqdn_connections>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.fqdn_connections>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetFqdnConnectionsIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.fqdn_connections>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.fqdn_connections(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetFqdnConnectionsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.fqdn_connections>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.fqdn_connections>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.fqdn_connections>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.fqdn_connections>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetFqdnConnectionsIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.fqdn_connections>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.fqdn_connections(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getDeleteFqdnConnectionsIdKey() {
  return ['fqdn_connections', '/fqdn_connections/{id}', 'DELETE'] as const
}

export function useDeleteFqdnConnectionsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.fqdn_connections>['delete']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.fqdn_connections>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.fqdn_connections>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.fqdn_connections>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.fqdn_connections>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteFqdnConnectionsIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.fqdn_connections>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.fqdn_connections>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.fqdn_connections>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.fqdn_connections>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.fqdn_connections>['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client.fqdn_connections(params).delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPatchFqdnConnectionsIdKey() {
  return ['fqdn_connections', '/fqdn_connections/{id}', 'PATCH'] as const
}

export function usePatchFqdnConnectionsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.fqdn_connections>['patch']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.fqdn_connections>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.fqdn_connections>['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.fqdn_connections>['patch']>[0]
        options?: Parameters<ReturnType<typeof client.fqdn_connections>['patch']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPatchFqdnConnectionsIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.fqdn_connections>['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.fqdn_connections>['patch']>[0]
        options?: Parameters<ReturnType<typeof client.fqdn_connections>['patch']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.fqdn_connections>['patch']>[0]
            options?: Parameters<ReturnType<typeof client.fqdn_connections>['patch']>[1]
          }
        },
      ) => {
        const { data, error } = await client.fqdn_connections(params).patch(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetFqdnsKey(options?: Parameters<typeof client.fqdns.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['fqdns', '/fqdns', keyArgs] as const
}

export function useGetFqdns<
  TError = Exclude<Awaited<ReturnType<typeof client.fqdns.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.fqdns.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.fqdns.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetFqdnsKey(clientOptions) : customKey) : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.fqdns.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.fqdns.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetFqdns<
  TError = Exclude<Awaited<ReturnType<typeof client.fqdns.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.fqdns.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.fqdns.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetFqdnsKey(clientOptions) : customKey) : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.fqdns.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.fqdns.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostFqdnsKey() {
  return ['fqdns', '/fqdns', 'POST'] as const
}

export function usePostFqdns<
  TError = Exclude<Awaited<ReturnType<typeof client.fqdns.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.fqdns.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.fqdns.post>[0]
      options?: Parameters<typeof client.fqdns.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostFqdnsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.fqdns.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.fqdns.post>[0]
        options?: Parameters<typeof client.fqdns.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.fqdns.post>[0]
            options?: Parameters<typeof client.fqdns.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.fqdns.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetFqdnsIdKey(params: Parameters<typeof client.fqdns>[0]) {
  return ['fqdns', '/fqdns/{id}', params] as const
}

export function useGetFqdnsId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.fqdns>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.fqdns>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<Awaited<ReturnType<ReturnType<typeof client.fqdns>['get']>>, { error: null }>['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.fqdns>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetFqdnsIdKey(params) : customKey) : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<ReturnType<typeof client.fqdns>['get']>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.fqdns(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetFqdnsId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.fqdns>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.fqdns>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<Awaited<ReturnType<ReturnType<typeof client.fqdns>['get']>>, { error: null }>['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.fqdns>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetFqdnsIdKey(params) : customKey) : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<ReturnType<typeof client.fqdns>['get']>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.fqdns(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getDeleteFqdnsIdKey() {
  return ['fqdns', '/fqdns/{id}', 'DELETE'] as const
}

export function useDeleteFqdnsId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.fqdns>['delete']>>['error'], null>,
>(
  params: Parameters<typeof client.fqdns>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.fqdns>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.fqdns>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.fqdns>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteFqdnsIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.fqdns>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.fqdns>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.fqdns>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.fqdns>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.fqdns>['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client.fqdns(params).delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPatchFqdnsIdKey() {
  return ['fqdns', '/fqdns/{id}', 'PATCH'] as const
}

export function usePatchFqdnsId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.fqdns>['patch']>>['error'], null>,
>(
  params: Parameters<typeof client.fqdns>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.fqdns>['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.fqdns>['patch']>[0]
        options?: Parameters<ReturnType<typeof client.fqdns>['patch']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPatchFqdnsIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.fqdns>['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.fqdns>['patch']>[0]
        options?: Parameters<ReturnType<typeof client.fqdns>['patch']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.fqdns>['patch']>[0]
            options?: Parameters<ReturnType<typeof client.fqdns>['patch']>[1]
          }
        },
      ) => {
        const { data, error } = await client.fqdns(params).patch(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetInventoryCoverageKey(
  options: Parameters<typeof client.inventory_coverage.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['inventory_coverage', '/inventory_coverage', keyArgs] as const
}

export function useGetInventoryCoverage<
  TError = Exclude<Awaited<ReturnType<typeof client.inventory_coverage.get>>['error'], null>,
>(options: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.inventory_coverage.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.inventory_coverage.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetInventoryCoverageKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.inventory_coverage.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.inventory_coverage.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetInventoryCoverage<
  TError = Exclude<Awaited<ReturnType<typeof client.inventory_coverage.get>>['error'], null>,
>(options: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.inventory_coverage.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.inventory_coverage.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetInventoryCoverageKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.inventory_coverage.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.inventory_coverage.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetIpConnectionsKey(options?: Parameters<typeof client.ip_connections.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['ip_connections', '/ip_connections', keyArgs] as const
}

export function useGetIpConnections<
  TError = Exclude<Awaited<ReturnType<typeof client.ip_connections.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.ip_connections.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.ip_connections.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetIpConnectionsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.ip_connections.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.ip_connections.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetIpConnections<
  TError = Exclude<Awaited<ReturnType<typeof client.ip_connections.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.ip_connections.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.ip_connections.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetIpConnectionsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.ip_connections.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.ip_connections.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostIpConnectionsKey() {
  return ['ip_connections', '/ip_connections', 'POST'] as const
}

export function usePostIpConnections<
  TError = Exclude<Awaited<ReturnType<typeof client.ip_connections.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.ip_connections.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.ip_connections.post>[0]
      options?: Parameters<typeof client.ip_connections.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostIpConnectionsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.ip_connections.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.ip_connections.post>[0]
        options?: Parameters<typeof client.ip_connections.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.ip_connections.post>[0]
            options?: Parameters<typeof client.ip_connections.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.ip_connections.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetIpConnectionsIdKey(params: Parameters<typeof client.ip_connections>[0]) {
  return ['ip_connections', '/ip_connections/{id}', params] as const
}

export function useGetIpConnectionsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.ip_connections>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.ip_connections>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.ip_connections>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.ip_connections>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetIpConnectionsIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.ip_connections>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.ip_connections(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetIpConnectionsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.ip_connections>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.ip_connections>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.ip_connections>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.ip_connections>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetIpConnectionsIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.ip_connections>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.ip_connections(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getDeleteIpConnectionsIdKey() {
  return ['ip_connections', '/ip_connections/{id}', 'DELETE'] as const
}

export function useDeleteIpConnectionsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.ip_connections>['delete']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.ip_connections>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.ip_connections>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.ip_connections>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.ip_connections>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteIpConnectionsIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.ip_connections>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.ip_connections>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.ip_connections>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.ip_connections>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.ip_connections>['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client.ip_connections(params).delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPatchIpConnectionsIdKey() {
  return ['ip_connections', '/ip_connections/{id}', 'PATCH'] as const
}

export function usePatchIpConnectionsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.ip_connections>['patch']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.ip_connections>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.ip_connections>['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.ip_connections>['patch']>[0]
        options?: Parameters<ReturnType<typeof client.ip_connections>['patch']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPatchIpConnectionsIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.ip_connections>['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.ip_connections>['patch']>[0]
        options?: Parameters<ReturnType<typeof client.ip_connections>['patch']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.ip_connections>['patch']>[0]
            options?: Parameters<ReturnType<typeof client.ip_connections>['patch']>[1]
          }
        },
      ) => {
        const { data, error } = await client.ip_connections(params).patch(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetIpsKey(options?: Parameters<typeof client.ips.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['ips', '/ips', keyArgs] as const
}

export function useGetIps<
  TError = Exclude<Awaited<ReturnType<typeof client.ips.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.ips.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.ips.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetIpsKey(clientOptions) : customKey) : null
  return {
    swrKey,
    ...useSWR<Extract<Awaited<ReturnType<typeof client.ips.get>>, { error: null }>['data'], TError>(
      swrKey,
      async () => {
        const { data, error } = await client.ips.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetIps<
  TError = Exclude<Awaited<ReturnType<typeof client.ips.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.ips.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.ips.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetIpsKey(clientOptions) : customKey) : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.ips.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.ips.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostIpsKey() {
  return ['ips', '/ips', 'POST'] as const
}

export function usePostIps<
  TError = Exclude<Awaited<ReturnType<typeof client.ips.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.ips.post>>, { error: null }>['data'],
    TError,
    Key,
    { body: Parameters<typeof client.ips.post>[0]; options?: Parameters<typeof client.ips.post>[1] }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostIpsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.ips.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.ips.post>[0]
        options?: Parameters<typeof client.ips.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.ips.post>[0]
            options?: Parameters<typeof client.ips.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.ips.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetIpsIdKey(params: Parameters<typeof client.ips>[0]) {
  return ['ips', '/ips/{id}', params] as const
}

export function useGetIpsId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.ips>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.ips>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<Awaited<ReturnType<ReturnType<typeof client.ips>['get']>>, { error: null }>['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.ips>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetIpsIdKey(params) : customKey) : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<ReturnType<typeof client.ips>['get']>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.ips(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetIpsId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.ips>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.ips>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<Awaited<ReturnType<ReturnType<typeof client.ips>['get']>>, { error: null }>['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.ips>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetIpsIdKey(params) : customKey) : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<ReturnType<typeof client.ips>['get']>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.ips(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getDeleteIpsIdKey() {
  return ['ips', '/ips/{id}', 'DELETE'] as const
}

export function useDeleteIpsId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.ips>['delete']>>['error'], null>,
>(
  params: Parameters<typeof client.ips>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.ips>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.ips>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.ips>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteIpsIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.ips>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.ips>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.ips>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.ips>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.ips>['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client.ips(params).delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPatchIpsIdKey() {
  return ['ips', '/ips/{id}', 'PATCH'] as const
}

export function usePatchIpsId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.ips>['patch']>>['error'], null>,
>(
  params: Parameters<typeof client.ips>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<Awaited<ReturnType<ReturnType<typeof client.ips>['patch']>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.ips>['patch']>[0]
        options?: Parameters<ReturnType<typeof client.ips>['patch']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPatchIpsIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<ReturnType<typeof client.ips>['patch']>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.ips>['patch']>[0]
        options?: Parameters<ReturnType<typeof client.ips>['patch']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.ips>['patch']>[0]
            options?: Parameters<ReturnType<typeof client.ips>['patch']>[1]
          }
        },
      ) => {
        const { data, error } = await client.ips(params).patch(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostLedgerBillingGroupReportsKey() {
  return ['ledger_billing_group_reports', '/ledger_billing_group_reports', 'POST'] as const
}

export function usePostLedgerBillingGroupReports<
  TError = Exclude<
    Awaited<ReturnType<typeof client.ledger_billing_group_reports.post>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.ledger_billing_group_reports.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.ledger_billing_group_reports.post>[0]
      options?: Parameters<typeof client.ledger_billing_group_reports.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostLedgerBillingGroupReportsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.ledger_billing_group_reports.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.ledger_billing_group_reports.post>[0]
        options?: Parameters<typeof client.ledger_billing_group_reports.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.ledger_billing_group_reports.post>[0]
            options?: Parameters<typeof client.ledger_billing_group_reports.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.ledger_billing_group_reports.post(
          arg.body,
          arg.options,
        )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetLedgerBillingGroupReportsIdKey(
  params: Parameters<typeof client.ledger_billing_group_reports>[0],
) {
  return ['ledger_billing_group_reports', '/ledger_billing_group_reports/{id}', params] as const
}

export function useGetLedgerBillingGroupReportsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.ledger_billing_group_reports>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.ledger_billing_group_reports>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.ledger_billing_group_reports>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.ledger_billing_group_reports>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetLedgerBillingGroupReportsIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.ledger_billing_group_reports>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.ledger_billing_group_reports(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetLedgerBillingGroupReportsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.ledger_billing_group_reports>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.ledger_billing_group_reports>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.ledger_billing_group_reports>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.ledger_billing_group_reports>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetLedgerBillingGroupReportsIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.ledger_billing_group_reports>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.ledger_billing_group_reports(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetManagedAccountsKey(
  options?: Parameters<typeof client.managed_accounts.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['managed_accounts', '/managed_accounts', keyArgs] as const
}

export function useGetManagedAccounts<
  TError = Exclude<Awaited<ReturnType<typeof client.managed_accounts.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.managed_accounts.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.managed_accounts.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetManagedAccountsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.managed_accounts.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.managed_accounts.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetManagedAccounts<
  TError = Exclude<Awaited<ReturnType<typeof client.managed_accounts.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.managed_accounts.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.managed_accounts.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetManagedAccountsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.managed_accounts.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.managed_accounts.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostManagedAccountsKey() {
  return ['managed_accounts', '/managed_accounts', 'POST'] as const
}

export function usePostManagedAccounts<
  TError = Exclude<Awaited<ReturnType<typeof client.managed_accounts.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.managed_accounts.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.managed_accounts.post>[0]
      options?: Parameters<typeof client.managed_accounts.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostManagedAccountsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.managed_accounts.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.managed_accounts.post>[0]
        options?: Parameters<typeof client.managed_accounts.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.managed_accounts.post>[0]
            options?: Parameters<typeof client.managed_accounts.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.managed_accounts.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetManagedAccountsIdKey(params: Parameters<typeof client.managed_accounts>[0]) {
  return ['managed_accounts', '/managed_accounts/{id}', params] as const
}

export function useGetManagedAccountsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.managed_accounts>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.managed_accounts>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.managed_accounts>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.managed_accounts>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetManagedAccountsIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.managed_accounts>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.managed_accounts(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetManagedAccountsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.managed_accounts>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.managed_accounts>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.managed_accounts>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.managed_accounts>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetManagedAccountsIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.managed_accounts>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.managed_accounts(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostManagedAccountsIdActionsDisableKey() {
  return ['managed_accounts', '/managed_accounts/{id}/actions/disable', 'POST'] as const
}

export function usePostManagedAccountsIdActionsDisable<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.managed_accounts>['actions']['disable']['post']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.managed_accounts>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.managed_accounts>['actions']['disable']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<typeof client.managed_accounts>['actions']['disable']['post']
        >[0]
        options?: Parameters<
          ReturnType<typeof client.managed_accounts>['actions']['disable']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostManagedAccountsIdActionsDisableKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.managed_accounts>['actions']['disable']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<typeof client.managed_accounts>['actions']['disable']['post']
        >[0]
        options?: Parameters<
          ReturnType<typeof client.managed_accounts>['actions']['disable']['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<
              ReturnType<typeof client.managed_accounts>['actions']['disable']['post']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.managed_accounts>['actions']['disable']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .managed_accounts(params)
          .actions.disable.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostManagedAccountsIdActionsEnableKey() {
  return ['managed_accounts', '/managed_accounts/{id}/actions/enable', 'POST'] as const
}

export function usePostManagedAccountsIdActionsEnable<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.managed_accounts>['actions']['enable']['post']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.managed_accounts>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.managed_accounts>['actions']['enable']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<typeof client.managed_accounts>['actions']['enable']['post']
        >[0]
        options?: Parameters<
          ReturnType<typeof client.managed_accounts>['actions']['enable']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostManagedAccountsIdActionsEnableKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.managed_accounts>['actions']['enable']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<typeof client.managed_accounts>['actions']['enable']['post']
        >[0]
        options?: Parameters<
          ReturnType<typeof client.managed_accounts>['actions']['enable']['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<
              ReturnType<typeof client.managed_accounts>['actions']['enable']['post']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.managed_accounts>['actions']['enable']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .managed_accounts(params)
          .actions.enable.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetMediaKey() {
  return ['media', '/media'] as const
}

export function useGetMedia<
  TError = Exclude<Awaited<ReturnType<typeof client.media.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.media.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.media.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey = enabled !== false ? (customKey === undefined ? getGetMediaKey() : customKey) : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.media.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.media.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetMedia<
  TError = Exclude<Awaited<ReturnType<typeof client.media.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.media.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.media.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey = enabled !== false ? (customKey === undefined ? getGetMediaKey() : customKey) : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.media.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.media.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostMediaKey() {
  return ['media', '/media', 'POST'] as const
}

export function usePostMedia<
  TError = Exclude<Awaited<ReturnType<typeof client.media.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.media.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.media.post>[0]
      options?: Parameters<typeof client.media.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostMediaKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.media.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.media.post>[0]
        options?: Parameters<typeof client.media.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.media.post>[0]
            options?: Parameters<typeof client.media.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.media.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetMediaMediaNameKey(params: Parameters<typeof client.media>[0]) {
  return ['media', '/media/{media_name}', params] as const
}

export function useGetMediaMediaName<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.media>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.media>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<Awaited<ReturnType<ReturnType<typeof client.media>['get']>>, { error: null }>['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.media>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetMediaMediaNameKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<ReturnType<typeof client.media>['get']>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.media(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetMediaMediaName<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.media>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.media>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<Awaited<ReturnType<ReturnType<typeof client.media>['get']>>, { error: null }>['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.media>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetMediaMediaNameKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<ReturnType<typeof client.media>['get']>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.media(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutMediaMediaNameKey() {
  return ['media', '/media/{media_name}', 'PUT'] as const
}

export function usePutMediaMediaName<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.media>['put']>>['error'], null>,
>(
  params: Parameters<typeof client.media>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<Awaited<ReturnType<ReturnType<typeof client.media>['put']>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.media>['put']>[0]
        options?: Parameters<ReturnType<typeof client.media>['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutMediaMediaNameKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<ReturnType<typeof client.media>['put']>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.media>['put']>[0]
        options?: Parameters<ReturnType<typeof client.media>['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.media>['put']>[0]
            options?: Parameters<ReturnType<typeof client.media>['put']>[1]
          }
        },
      ) => {
        const { data, error } = await client.media(params).put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteMediaMediaNameKey() {
  return ['media', '/media/{media_name}', 'DELETE'] as const
}

export function useDeleteMediaMediaName<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.media>['delete']>>['error'], null>,
>(
  params: Parameters<typeof client.media>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.media>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.media>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.media>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteMediaMediaNameKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.media>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.media>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.media>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.media>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.media>['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client.media(params).delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetMediaMediaNameDownloadKey(params: Parameters<typeof client.media>[0]) {
  return ['media', '/media/{media_name}/download', params] as const
}

export function useGetMediaMediaNameDownload<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.media>['download']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.media>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.media>['download']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.media>['download']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetMediaMediaNameDownloadKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.media>['download']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.media(params).download.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetMediaMediaNameDownload<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.media>['download']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.media>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.media>['download']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.media>['download']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetMediaMediaNameDownloadKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.media>['download']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.media(params).download.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetMessageDetailRecordsKey(
  options: Parameters<typeof client.message_detail_records.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['message_detail_records', '/message_detail_records', keyArgs] as const
}

export function useGetMessageDetailRecords<
  TError = Exclude<Awaited<ReturnType<typeof client.message_detail_records.get>>['error'], null>,
>(options: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.message_detail_records.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.message_detail_records.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetMessageDetailRecordsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<typeof client.message_detail_records.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.message_detail_records.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetMessageDetailRecords<
  TError = Exclude<Awaited<ReturnType<typeof client.message_detail_records.get>>['error'], null>,
>(options: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.message_detail_records.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.message_detail_records.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetMessageDetailRecordsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<typeof client.message_detail_records.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.message_detail_records.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetMessageDetailRecordsIdMessageBodyKey(
  params: Parameters<typeof client.message_detail_records>[0],
) {
  return ['message_detail_records', '/message_detail_records/{id}/message_body', params] as const
}

export function useGetMessageDetailRecordsIdMessageBody<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.message_detail_records>['message_body']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.message_detail_records>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.message_detail_records>['message_body']['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.message_detail_records>['message_body']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetMessageDetailRecordsIdMessageBodyKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.message_detail_records>['message_body']['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .message_detail_records(params)
          .message_body.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetMessageDetailRecordsIdMessageBody<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.message_detail_records>['message_body']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.message_detail_records>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.message_detail_records>['message_body']['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.message_detail_records>['message_body']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetMessageDetailRecordsIdMessageBodyKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.message_detail_records>['message_body']['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .message_detail_records(params)
          .message_body.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostMessagesKey() {
  return ['messages', '/messages', 'POST'] as const
}

export function usePostMessages<
  TError = Exclude<Awaited<ReturnType<typeof client.messages.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.messages.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.messages.post>[0]
      options?: Parameters<typeof client.messages.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostMessagesKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.messages.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.messages.post>[0]
        options?: Parameters<typeof client.messages.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.messages.post>[0]
            options?: Parameters<typeof client.messages.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.messages.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostMessagesLongCodeKey() {
  return ['messages', '/messages/long_code', 'POST'] as const
}

export function usePostMessagesLongCode<
  TError = Exclude<Awaited<ReturnType<typeof client.messages.long_code.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.messages.long_code.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.messages.long_code.post>[0]
      options?: Parameters<typeof client.messages.long_code.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostMessagesLongCodeKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.messages.long_code.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.messages.long_code.post>[0]
        options?: Parameters<typeof client.messages.long_code.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.messages.long_code.post>[0]
            options?: Parameters<typeof client.messages.long_code.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.messages.long_code.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostMessagesNumberPoolKey() {
  return ['messages', '/messages/number_pool', 'POST'] as const
}

export function usePostMessagesNumberPool<
  TError = Exclude<Awaited<ReturnType<typeof client.messages.number_pool.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.messages.number_pool.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.messages.number_pool.post>[0]
      options?: Parameters<typeof client.messages.number_pool.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostMessagesNumberPoolKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.messages.number_pool.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.messages.number_pool.post>[0]
        options?: Parameters<typeof client.messages.number_pool.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.messages.number_pool.post>[0]
            options?: Parameters<typeof client.messages.number_pool.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.messages.number_pool.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostMessagesShortCodeKey() {
  return ['messages', '/messages/short_code', 'POST'] as const
}

export function usePostMessagesShortCode<
  TError = Exclude<Awaited<ReturnType<typeof client.messages.short_code.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.messages.short_code.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.messages.short_code.post>[0]
      options?: Parameters<typeof client.messages.short_code.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostMessagesShortCodeKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.messages.short_code.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.messages.short_code.post>[0]
        options?: Parameters<typeof client.messages.short_code.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.messages.short_code.post>[0]
            options?: Parameters<typeof client.messages.short_code.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.messages.short_code.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetMessagesIdKey(params: Parameters<typeof client.messages>[0]) {
  return ['messages', '/messages/{id}', params] as const
}

export function useGetMessagesId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.messages>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.messages>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.messages>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.messages>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetMessagesIdKey(params) : customKey) : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.messages>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.messages(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetMessagesId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.messages>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.messages>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.messages>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.messages>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetMessagesIdKey(params) : customKey) : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.messages>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.messages(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetMessagingHostedNumberOrdersKey(
  options?: Parameters<typeof client.messaging_hosted_number_orders.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['messaging_hosted_number_orders', '/messaging_hosted_number_orders', keyArgs] as const
}

export function useGetMessagingHostedNumberOrders<
  TError = Exclude<
    Awaited<ReturnType<typeof client.messaging_hosted_number_orders.get>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.messaging_hosted_number_orders.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.messaging_hosted_number_orders.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetMessagingHostedNumberOrdersKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<typeof client.messaging_hosted_number_orders.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.messaging_hosted_number_orders.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetMessagingHostedNumberOrders<
  TError = Exclude<
    Awaited<ReturnType<typeof client.messaging_hosted_number_orders.get>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.messaging_hosted_number_orders.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.messaging_hosted_number_orders.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetMessagingHostedNumberOrdersKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<typeof client.messaging_hosted_number_orders.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.messaging_hosted_number_orders.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostMessagingHostedNumberOrdersKey() {
  return ['messaging_hosted_number_orders', '/messaging_hosted_number_orders', 'POST'] as const
}

export function usePostMessagingHostedNumberOrders<
  TError = Exclude<
    Awaited<ReturnType<typeof client.messaging_hosted_number_orders.post>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.messaging_hosted_number_orders.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.messaging_hosted_number_orders.post>[0]
      options?: Parameters<typeof client.messaging_hosted_number_orders.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostMessagingHostedNumberOrdersKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.messaging_hosted_number_orders.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.messaging_hosted_number_orders.post>[0]
        options?: Parameters<typeof client.messaging_hosted_number_orders.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.messaging_hosted_number_orders.post>[0]
            options?: Parameters<typeof client.messaging_hosted_number_orders.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.messaging_hosted_number_orders.post(
          arg.body,
          arg.options,
        )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetMessagingHostedNumberOrdersIdKey(
  params: Parameters<typeof client.messaging_hosted_number_orders>[0],
) {
  return ['messaging_hosted_number_orders', '/messaging_hosted_number_orders/{id}', params] as const
}

export function useGetMessagingHostedNumberOrdersId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.messaging_hosted_number_orders>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.messaging_hosted_number_orders>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.messaging_hosted_number_orders>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.messaging_hosted_number_orders>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetMessagingHostedNumberOrdersIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.messaging_hosted_number_orders>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .messaging_hosted_number_orders(params)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetMessagingHostedNumberOrdersId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.messaging_hosted_number_orders>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.messaging_hosted_number_orders>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.messaging_hosted_number_orders>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.messaging_hosted_number_orders>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetMessagingHostedNumberOrdersIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.messaging_hosted_number_orders>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .messaging_hosted_number_orders(params)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostMessagingHostedNumberOrdersIdActionsFileUploadKey() {
  return [
    'messaging_hosted_number_orders',
    '/messaging_hosted_number_orders/{id}/actions/file_upload',
    'POST',
  ] as const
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
>(
  params: Parameters<typeof client.messaging_hosted_number_orders>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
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
      Key,
      {
        body: Parameters<
          ReturnType<typeof client.messaging_hosted_number_orders>['actions']['file_upload']['post']
        >[0]
        options?: Parameters<
          ReturnType<typeof client.messaging_hosted_number_orders>['actions']['file_upload']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostMessagingHostedNumberOrdersIdActionsFileUploadKey()
  return {
    swrKey,
    ...useSWRMutation<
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
      Key,
      {
        body: Parameters<
          ReturnType<typeof client.messaging_hosted_number_orders>['actions']['file_upload']['post']
        >[0]
        options?: Parameters<
          ReturnType<typeof client.messaging_hosted_number_orders>['actions']['file_upload']['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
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
          }
        },
      ) => {
        const { data, error } = await client
          .messaging_hosted_number_orders(params)
          .actions.file_upload.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteMessagingHostedNumbersIdKey() {
  return ['messaging_hosted_numbers', '/messaging_hosted_numbers/{id}', 'DELETE'] as const
}

export function useDeleteMessagingHostedNumbersId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.messaging_hosted_numbers>['delete']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.messaging_hosted_numbers>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.messaging_hosted_numbers>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.messaging_hosted_numbers>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.messaging_hosted_numbers>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteMessagingHostedNumbersIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.messaging_hosted_numbers>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.messaging_hosted_numbers>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.messaging_hosted_numbers>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.messaging_hosted_numbers>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.messaging_hosted_numbers>['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client
          .messaging_hosted_numbers(params)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetMessagingProfileMetricsKey(
  options?: Parameters<typeof client.messaging_profile_metrics.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['messaging_profile_metrics', '/messaging_profile_metrics', keyArgs] as const
}

export function useGetMessagingProfileMetrics<
  TError = Exclude<Awaited<ReturnType<typeof client.messaging_profile_metrics.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.messaging_profile_metrics.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.messaging_profile_metrics.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetMessagingProfileMetricsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<typeof client.messaging_profile_metrics.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.messaging_profile_metrics.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetMessagingProfileMetrics<
  TError = Exclude<Awaited<ReturnType<typeof client.messaging_profile_metrics.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.messaging_profile_metrics.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.messaging_profile_metrics.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetMessagingProfileMetricsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<typeof client.messaging_profile_metrics.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.messaging_profile_metrics.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetMessagingProfilesKey(
  options?: Parameters<typeof client.messaging_profiles.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['messaging_profiles', '/messaging_profiles', keyArgs] as const
}

export function useGetMessagingProfiles<
  TError = Exclude<Awaited<ReturnType<typeof client.messaging_profiles.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.messaging_profiles.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.messaging_profiles.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetMessagingProfilesKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.messaging_profiles.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.messaging_profiles.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetMessagingProfiles<
  TError = Exclude<Awaited<ReturnType<typeof client.messaging_profiles.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.messaging_profiles.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.messaging_profiles.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetMessagingProfilesKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.messaging_profiles.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.messaging_profiles.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostMessagingProfilesKey() {
  return ['messaging_profiles', '/messaging_profiles', 'POST'] as const
}

export function usePostMessagingProfiles<
  TError = Exclude<Awaited<ReturnType<typeof client.messaging_profiles.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.messaging_profiles.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.messaging_profiles.post>[0]
      options?: Parameters<typeof client.messaging_profiles.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostMessagingProfilesKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.messaging_profiles.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.messaging_profiles.post>[0]
        options?: Parameters<typeof client.messaging_profiles.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.messaging_profiles.post>[0]
            options?: Parameters<typeof client.messaging_profiles.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.messaging_profiles.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetMessagingProfilesIdKey(
  params: Parameters<typeof client.messaging_profiles>[0],
) {
  return ['messaging_profiles', '/messaging_profiles/{id}', params] as const
}

export function useGetMessagingProfilesId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.messaging_profiles>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.messaging_profiles>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.messaging_profiles>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.messaging_profiles>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetMessagingProfilesIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.messaging_profiles>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.messaging_profiles(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetMessagingProfilesId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.messaging_profiles>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.messaging_profiles>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.messaging_profiles>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.messaging_profiles>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetMessagingProfilesIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.messaging_profiles>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.messaging_profiles(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getDeleteMessagingProfilesIdKey() {
  return ['messaging_profiles', '/messaging_profiles/{id}', 'DELETE'] as const
}

export function useDeleteMessagingProfilesId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.messaging_profiles>['delete']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.messaging_profiles>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.messaging_profiles>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.messaging_profiles>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.messaging_profiles>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteMessagingProfilesIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.messaging_profiles>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.messaging_profiles>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.messaging_profiles>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.messaging_profiles>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.messaging_profiles>['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client
          .messaging_profiles(params)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPatchMessagingProfilesIdKey() {
  return ['messaging_profiles', '/messaging_profiles/{id}', 'PATCH'] as const
}

export function usePatchMessagingProfilesId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.messaging_profiles>['patch']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.messaging_profiles>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.messaging_profiles>['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.messaging_profiles>['patch']>[0]
        options?: Parameters<ReturnType<typeof client.messaging_profiles>['patch']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPatchMessagingProfilesIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.messaging_profiles>['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.messaging_profiles>['patch']>[0]
        options?: Parameters<ReturnType<typeof client.messaging_profiles>['patch']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.messaging_profiles>['patch']>[0]
            options?: Parameters<ReturnType<typeof client.messaging_profiles>['patch']>[1]
          }
        },
      ) => {
        const { data, error } = await client.messaging_profiles(params).patch(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetMessagingProfilesIdMetricsKey(
  params: Parameters<typeof client.messaging_profiles>[0],
  options?: Parameters<ReturnType<typeof client.messaging_profiles>['metrics']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['messaging_profiles', '/messaging_profiles/{id}/metrics', params, keyArgs] as const
}

export function useGetMessagingProfilesIdMetrics<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.messaging_profiles>['metrics']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.messaging_profiles>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.messaging_profiles>['metrics']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.messaging_profiles>['metrics']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetMessagingProfilesIdMetricsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.messaging_profiles>['metrics']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.messaging_profiles(params).metrics.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetMessagingProfilesIdMetrics<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.messaging_profiles>['metrics']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.messaging_profiles>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.messaging_profiles>['metrics']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.messaging_profiles>['metrics']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetMessagingProfilesIdMetricsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.messaging_profiles>['metrics']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.messaging_profiles(params).metrics.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetMessagingProfilesIdPhoneNumbersKey(
  params: Parameters<typeof client.messaging_profiles>[0],
  options?: Parameters<ReturnType<typeof client.messaging_profiles>['phone_numbers']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['messaging_profiles', '/messaging_profiles/{id}/phone_numbers', params, keyArgs] as const
}

export function useGetMessagingProfilesIdPhoneNumbers<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.messaging_profiles>['phone_numbers']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.messaging_profiles>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.messaging_profiles>['phone_numbers']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.messaging_profiles>['phone_numbers']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetMessagingProfilesIdPhoneNumbersKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.messaging_profiles>['phone_numbers']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .messaging_profiles(params)
          .phone_numbers.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetMessagingProfilesIdPhoneNumbers<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.messaging_profiles>['phone_numbers']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.messaging_profiles>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.messaging_profiles>['phone_numbers']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.messaging_profiles>['phone_numbers']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetMessagingProfilesIdPhoneNumbersKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.messaging_profiles>['phone_numbers']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .messaging_profiles(params)
          .phone_numbers.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetMessagingProfilesIdShortCodesKey(
  params: Parameters<typeof client.messaging_profiles>[0],
  options?: Parameters<ReturnType<typeof client.messaging_profiles>['short_codes']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['messaging_profiles', '/messaging_profiles/{id}/short_codes', params, keyArgs] as const
}

export function useGetMessagingProfilesIdShortCodes<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.messaging_profiles>['short_codes']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.messaging_profiles>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.messaging_profiles>['short_codes']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.messaging_profiles>['short_codes']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetMessagingProfilesIdShortCodesKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.messaging_profiles>['short_codes']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .messaging_profiles(params)
          .short_codes.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetMessagingProfilesIdShortCodes<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.messaging_profiles>['short_codes']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.messaging_profiles>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.messaging_profiles>['short_codes']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.messaging_profiles>['short_codes']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetMessagingProfilesIdShortCodesKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.messaging_profiles>['short_codes']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .messaging_profiles(params)
          .short_codes.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetMessagingUrlDomainsKey(
  options?: Parameters<typeof client.messaging_url_domains.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['messaging_url_domains', '/messaging_url_domains', keyArgs] as const
}

export function useGetMessagingUrlDomains<
  TError = Exclude<Awaited<ReturnType<typeof client.messaging_url_domains.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.messaging_url_domains.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.messaging_url_domains.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetMessagingUrlDomainsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<typeof client.messaging_url_domains.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.messaging_url_domains.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetMessagingUrlDomains<
  TError = Exclude<Awaited<ReturnType<typeof client.messaging_url_domains.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.messaging_url_domains.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.messaging_url_domains.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetMessagingUrlDomainsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<typeof client.messaging_url_domains.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.messaging_url_domains.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetMobileOperatorNetworksKey(
  options?: Parameters<typeof client.mobile_operator_networks.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['mobile_operator_networks', '/mobile_operator_networks', keyArgs] as const
}

export function useGetMobileOperatorNetworks<
  TError = Exclude<Awaited<ReturnType<typeof client.mobile_operator_networks.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.mobile_operator_networks.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.mobile_operator_networks.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetMobileOperatorNetworksKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<typeof client.mobile_operator_networks.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.mobile_operator_networks.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetMobileOperatorNetworks<
  TError = Exclude<Awaited<ReturnType<typeof client.mobile_operator_networks.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.mobile_operator_networks.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.mobile_operator_networks.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetMobileOperatorNetworksKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<typeof client.mobile_operator_networks.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.mobile_operator_networks.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetNotificationChannelsKey(
  options?: Parameters<typeof client.notification_channels.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['notification_channels', '/notification_channels', keyArgs] as const
}

export function useGetNotificationChannels<
  TError = Exclude<Awaited<ReturnType<typeof client.notification_channels.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.notification_channels.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.notification_channels.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetNotificationChannelsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<typeof client.notification_channels.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.notification_channels.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetNotificationChannels<
  TError = Exclude<Awaited<ReturnType<typeof client.notification_channels.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.notification_channels.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.notification_channels.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetNotificationChannelsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<typeof client.notification_channels.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.notification_channels.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostNotificationChannelsKey() {
  return ['notification_channels', '/notification_channels', 'POST'] as const
}

export function usePostNotificationChannels<
  TError = Exclude<Awaited<ReturnType<typeof client.notification_channels.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.notification_channels.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.notification_channels.post>[0]
      options?: Parameters<typeof client.notification_channels.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostNotificationChannelsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.notification_channels.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.notification_channels.post>[0]
        options?: Parameters<typeof client.notification_channels.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.notification_channels.post>[0]
            options?: Parameters<typeof client.notification_channels.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.notification_channels.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetNotificationChannelsIdKey(
  params: Parameters<typeof client.notification_channels>[0],
) {
  return ['notification_channels', '/notification_channels/{id}', params] as const
}

export function useGetNotificationChannelsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.notification_channels>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.notification_channels>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.notification_channels>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.notification_channels>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetNotificationChannelsIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.notification_channels>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.notification_channels(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetNotificationChannelsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.notification_channels>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.notification_channels>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.notification_channels>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.notification_channels>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetNotificationChannelsIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.notification_channels>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.notification_channels(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getDeleteNotificationChannelsIdKey() {
  return ['notification_channels', '/notification_channels/{id}', 'DELETE'] as const
}

export function useDeleteNotificationChannelsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.notification_channels>['delete']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.notification_channels>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.notification_channels>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.notification_channels>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.notification_channels>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteNotificationChannelsIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.notification_channels>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.notification_channels>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.notification_channels>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.notification_channels>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.notification_channels>['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client
          .notification_channels(params)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPatchNotificationChannelsIdKey() {
  return ['notification_channels', '/notification_channels/{id}', 'PATCH'] as const
}

export function usePatchNotificationChannelsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.notification_channels>['patch']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.notification_channels>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.notification_channels>['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.notification_channels>['patch']>[0]
        options?: Parameters<ReturnType<typeof client.notification_channels>['patch']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPatchNotificationChannelsIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.notification_channels>['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.notification_channels>['patch']>[0]
        options?: Parameters<ReturnType<typeof client.notification_channels>['patch']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.notification_channels>['patch']>[0]
            options?: Parameters<ReturnType<typeof client.notification_channels>['patch']>[1]
          }
        },
      ) => {
        const { data, error } = await client
          .notification_channels(params)
          .patch(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetNotificationEventConditionsKey(
  options?: Parameters<typeof client.notification_event_conditions.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['notification_event_conditions', '/notification_event_conditions', keyArgs] as const
}

export function useGetNotificationEventConditions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.notification_event_conditions.get>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.notification_event_conditions.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.notification_event_conditions.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetNotificationEventConditionsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<typeof client.notification_event_conditions.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.notification_event_conditions.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetNotificationEventConditions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.notification_event_conditions.get>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.notification_event_conditions.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.notification_event_conditions.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetNotificationEventConditionsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<typeof client.notification_event_conditions.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.notification_event_conditions.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetNotificationEventsKey(
  options?: Parameters<typeof client.notification_events.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['notification_events', '/notification_events', keyArgs] as const
}

export function useGetNotificationEvents<
  TError = Exclude<Awaited<ReturnType<typeof client.notification_events.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.notification_events.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.notification_events.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetNotificationEventsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.notification_events.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.notification_events.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetNotificationEvents<
  TError = Exclude<Awaited<ReturnType<typeof client.notification_events.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.notification_events.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.notification_events.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetNotificationEventsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.notification_events.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.notification_events.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetNotificationProfilesKey(
  options?: Parameters<typeof client.notification_profiles.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['notification_profiles', '/notification_profiles', keyArgs] as const
}

export function useGetNotificationProfiles<
  TError = Exclude<Awaited<ReturnType<typeof client.notification_profiles.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.notification_profiles.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.notification_profiles.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetNotificationProfilesKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<typeof client.notification_profiles.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.notification_profiles.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetNotificationProfiles<
  TError = Exclude<Awaited<ReturnType<typeof client.notification_profiles.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.notification_profiles.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.notification_profiles.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetNotificationProfilesKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<typeof client.notification_profiles.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.notification_profiles.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostNotificationProfilesKey() {
  return ['notification_profiles', '/notification_profiles', 'POST'] as const
}

export function usePostNotificationProfiles<
  TError = Exclude<Awaited<ReturnType<typeof client.notification_profiles.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.notification_profiles.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.notification_profiles.post>[0]
      options?: Parameters<typeof client.notification_profiles.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostNotificationProfilesKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.notification_profiles.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.notification_profiles.post>[0]
        options?: Parameters<typeof client.notification_profiles.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.notification_profiles.post>[0]
            options?: Parameters<typeof client.notification_profiles.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.notification_profiles.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetNotificationProfilesIdKey(
  params: Parameters<typeof client.notification_profiles>[0],
) {
  return ['notification_profiles', '/notification_profiles/{id}', params] as const
}

export function useGetNotificationProfilesId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.notification_profiles>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.notification_profiles>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.notification_profiles>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.notification_profiles>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetNotificationProfilesIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.notification_profiles>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.notification_profiles(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetNotificationProfilesId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.notification_profiles>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.notification_profiles>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.notification_profiles>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.notification_profiles>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetNotificationProfilesIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.notification_profiles>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.notification_profiles(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getDeleteNotificationProfilesIdKey() {
  return ['notification_profiles', '/notification_profiles/{id}', 'DELETE'] as const
}

export function useDeleteNotificationProfilesId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.notification_profiles>['delete']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.notification_profiles>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.notification_profiles>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.notification_profiles>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.notification_profiles>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteNotificationProfilesIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.notification_profiles>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.notification_profiles>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.notification_profiles>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.notification_profiles>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.notification_profiles>['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client
          .notification_profiles(params)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPatchNotificationProfilesIdKey() {
  return ['notification_profiles', '/notification_profiles/{id}', 'PATCH'] as const
}

export function usePatchNotificationProfilesId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.notification_profiles>['patch']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.notification_profiles>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.notification_profiles>['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.notification_profiles>['patch']>[0]
        options?: Parameters<ReturnType<typeof client.notification_profiles>['patch']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPatchNotificationProfilesIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.notification_profiles>['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.notification_profiles>['patch']>[0]
        options?: Parameters<ReturnType<typeof client.notification_profiles>['patch']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.notification_profiles>['patch']>[0]
            options?: Parameters<ReturnType<typeof client.notification_profiles>['patch']>[1]
          }
        },
      ) => {
        const { data, error } = await client
          .notification_profiles(params)
          .patch(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetNotificationSettingsKey(
  options?: Parameters<typeof client.notification_settings.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['notification_settings', '/notification_settings', keyArgs] as const
}

export function useGetNotificationSettings<
  TError = Exclude<Awaited<ReturnType<typeof client.notification_settings.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.notification_settings.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.notification_settings.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetNotificationSettingsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<typeof client.notification_settings.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.notification_settings.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetNotificationSettings<
  TError = Exclude<Awaited<ReturnType<typeof client.notification_settings.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.notification_settings.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.notification_settings.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetNotificationSettingsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<typeof client.notification_settings.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.notification_settings.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostNotificationSettingsKey() {
  return ['notification_settings', '/notification_settings', 'POST'] as const
}

export function usePostNotificationSettings<
  TError = Exclude<Awaited<ReturnType<typeof client.notification_settings.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.notification_settings.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.notification_settings.post>[0]
      options?: Parameters<typeof client.notification_settings.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostNotificationSettingsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.notification_settings.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.notification_settings.post>[0]
        options?: Parameters<typeof client.notification_settings.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.notification_settings.post>[0]
            options?: Parameters<typeof client.notification_settings.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.notification_settings.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetNotificationSettingsIdKey(
  params: Parameters<typeof client.notification_settings>[0],
) {
  return ['notification_settings', '/notification_settings/{id}', params] as const
}

export function useGetNotificationSettingsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.notification_settings>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.notification_settings>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.notification_settings>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.notification_settings>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetNotificationSettingsIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.notification_settings>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.notification_settings(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetNotificationSettingsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.notification_settings>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.notification_settings>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.notification_settings>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.notification_settings>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetNotificationSettingsIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.notification_settings>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.notification_settings(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getDeleteNotificationSettingsIdKey() {
  return ['notification_settings', '/notification_settings/{id}', 'DELETE'] as const
}

export function useDeleteNotificationSettingsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.notification_settings>['delete']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.notification_settings>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.notification_settings>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.notification_settings>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.notification_settings>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteNotificationSettingsIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.notification_settings>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.notification_settings>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.notification_settings>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.notification_settings>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.notification_settings>['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client
          .notification_settings(params)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetNumberBlockOrdersKey(
  options?: Parameters<typeof client.number_block_orders.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['number_block_orders', '/number_block_orders', keyArgs] as const
}

export function useGetNumberBlockOrders<
  TError = Exclude<Awaited<ReturnType<typeof client.number_block_orders.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.number_block_orders.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.number_block_orders.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetNumberBlockOrdersKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.number_block_orders.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.number_block_orders.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetNumberBlockOrders<
  TError = Exclude<Awaited<ReturnType<typeof client.number_block_orders.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.number_block_orders.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.number_block_orders.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetNumberBlockOrdersKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.number_block_orders.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.number_block_orders.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostNumberBlockOrdersKey() {
  return ['number_block_orders', '/number_block_orders', 'POST'] as const
}

export function usePostNumberBlockOrders<
  TError = Exclude<Awaited<ReturnType<typeof client.number_block_orders.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.number_block_orders.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.number_block_orders.post>[0]
      options?: Parameters<typeof client.number_block_orders.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostNumberBlockOrdersKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.number_block_orders.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.number_block_orders.post>[0]
        options?: Parameters<typeof client.number_block_orders.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.number_block_orders.post>[0]
            options?: Parameters<typeof client.number_block_orders.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.number_block_orders.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetNumberBlockOrdersNumberBlockOrderIdKey(
  params: Parameters<typeof client.number_block_orders>[0],
) {
  return ['number_block_orders', '/number_block_orders/{number_block_order_id}', params] as const
}

export function useGetNumberBlockOrdersNumberBlockOrderId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.number_block_orders>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.number_block_orders>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.number_block_orders>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.number_block_orders>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetNumberBlockOrdersNumberBlockOrderIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.number_block_orders>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.number_block_orders(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetNumberBlockOrdersNumberBlockOrderId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.number_block_orders>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.number_block_orders>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.number_block_orders>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.number_block_orders>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetNumberBlockOrdersNumberBlockOrderIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.number_block_orders>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.number_block_orders(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetNumberLookupPhoneNumberKey(
  params: Parameters<typeof client.number_lookup>[0],
  options?: Parameters<ReturnType<typeof client.number_lookup>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['number_lookup', '/number_lookup/{phone_number}', params, keyArgs] as const
}

export function useGetNumberLookupPhoneNumber<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.number_lookup>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.number_lookup>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.number_lookup>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.number_lookup>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetNumberLookupPhoneNumberKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.number_lookup>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.number_lookup(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetNumberLookupPhoneNumber<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.number_lookup>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.number_lookup>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.number_lookup>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.number_lookup>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetNumberLookupPhoneNumberKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.number_lookup>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.number_lookup(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetNumberOrderDocumentsKey(
  options?: Parameters<typeof client.number_order_documents.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['number_order_documents', '/number_order_documents', keyArgs] as const
}

export function useGetNumberOrderDocuments<
  TError = Exclude<Awaited<ReturnType<typeof client.number_order_documents.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.number_order_documents.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.number_order_documents.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetNumberOrderDocumentsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<typeof client.number_order_documents.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.number_order_documents.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetNumberOrderDocuments<
  TError = Exclude<Awaited<ReturnType<typeof client.number_order_documents.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.number_order_documents.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.number_order_documents.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetNumberOrderDocumentsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<typeof client.number_order_documents.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.number_order_documents.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostNumberOrderDocumentsKey() {
  return ['number_order_documents', '/number_order_documents', 'POST'] as const
}

export function usePostNumberOrderDocuments<
  TError = Exclude<Awaited<ReturnType<typeof client.number_order_documents.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.number_order_documents.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.number_order_documents.post>[0]
      options?: Parameters<typeof client.number_order_documents.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostNumberOrderDocumentsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.number_order_documents.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.number_order_documents.post>[0]
        options?: Parameters<typeof client.number_order_documents.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.number_order_documents.post>[0]
            options?: Parameters<typeof client.number_order_documents.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.number_order_documents.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetNumberOrderDocumentsNumberOrderDocumentIdKey(
  params: Parameters<typeof client.number_order_documents>[0],
) {
  return [
    'number_order_documents',
    '/number_order_documents/{number_order_document_id}',
    params,
  ] as const
}

export function useGetNumberOrderDocumentsNumberOrderDocumentId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.number_order_documents>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.number_order_documents>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.number_order_documents>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.number_order_documents>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetNumberOrderDocumentsNumberOrderDocumentIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.number_order_documents>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.number_order_documents(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetNumberOrderDocumentsNumberOrderDocumentId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.number_order_documents>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.number_order_documents>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.number_order_documents>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.number_order_documents>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetNumberOrderDocumentsNumberOrderDocumentIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.number_order_documents>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.number_order_documents(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPatchNumberOrderDocumentsNumberOrderDocumentIdKey() {
  return [
    'number_order_documents',
    '/number_order_documents/{number_order_document_id}',
    'PATCH',
  ] as const
}

export function usePatchNumberOrderDocumentsNumberOrderDocumentId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.number_order_documents>['patch']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.number_order_documents>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.number_order_documents>['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.number_order_documents>['patch']>[0]
        options?: Parameters<ReturnType<typeof client.number_order_documents>['patch']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPatchNumberOrderDocumentsNumberOrderDocumentIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.number_order_documents>['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.number_order_documents>['patch']>[0]
        options?: Parameters<ReturnType<typeof client.number_order_documents>['patch']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.number_order_documents>['patch']>[0]
            options?: Parameters<ReturnType<typeof client.number_order_documents>['patch']>[1]
          }
        },
      ) => {
        const { data, error } = await client
          .number_order_documents(params)
          .patch(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetNumberOrderPhoneNumbersKey() {
  return ['number_order_phone_numbers', '/number_order_phone_numbers'] as const
}

export function useGetNumberOrderPhoneNumbers<
  TError = Exclude<
    Awaited<ReturnType<typeof client.number_order_phone_numbers.get>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.number_order_phone_numbers.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.number_order_phone_numbers.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetNumberOrderPhoneNumbersKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<typeof client.number_order_phone_numbers.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.number_order_phone_numbers.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetNumberOrderPhoneNumbers<
  TError = Exclude<
    Awaited<ReturnType<typeof client.number_order_phone_numbers.get>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.number_order_phone_numbers.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.number_order_phone_numbers.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetNumberOrderPhoneNumbersKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<typeof client.number_order_phone_numbers.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.number_order_phone_numbers.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetNumberOrderPhoneNumbersNumberOrderPhoneNumberIdKey(
  params: Parameters<typeof client.number_order_phone_numbers>[0],
) {
  return [
    'number_order_phone_numbers',
    '/number_order_phone_numbers/{number_order_phone_number_id}',
    params,
  ] as const
}

export function useGetNumberOrderPhoneNumbersNumberOrderPhoneNumberId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.number_order_phone_numbers>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.number_order_phone_numbers>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.number_order_phone_numbers>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.number_order_phone_numbers>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetNumberOrderPhoneNumbersNumberOrderPhoneNumberIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.number_order_phone_numbers>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.number_order_phone_numbers(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetNumberOrderPhoneNumbersNumberOrderPhoneNumberId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.number_order_phone_numbers>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.number_order_phone_numbers>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.number_order_phone_numbers>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.number_order_phone_numbers>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetNumberOrderPhoneNumbersNumberOrderPhoneNumberIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.number_order_phone_numbers>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.number_order_phone_numbers(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPatchNumberOrderPhoneNumbersNumberOrderPhoneNumberIdKey() {
  return [
    'number_order_phone_numbers',
    '/number_order_phone_numbers/{number_order_phone_number_id}',
    'PATCH',
  ] as const
}

export function usePatchNumberOrderPhoneNumbersNumberOrderPhoneNumberId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.number_order_phone_numbers>['patch']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.number_order_phone_numbers>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.number_order_phone_numbers>['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.number_order_phone_numbers>['patch']>[0]
        options?: Parameters<ReturnType<typeof client.number_order_phone_numbers>['patch']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPatchNumberOrderPhoneNumbersNumberOrderPhoneNumberIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.number_order_phone_numbers>['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.number_order_phone_numbers>['patch']>[0]
        options?: Parameters<ReturnType<typeof client.number_order_phone_numbers>['patch']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.number_order_phone_numbers>['patch']>[0]
            options?: Parameters<ReturnType<typeof client.number_order_phone_numbers>['patch']>[1]
          }
        },
      ) => {
        const { data, error } = await client
          .number_order_phone_numbers(params)
          .patch(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetNumberOrdersKey(options?: Parameters<typeof client.number_orders.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['number_orders', '/number_orders', keyArgs] as const
}

export function useGetNumberOrders<
  TError = Exclude<Awaited<ReturnType<typeof client.number_orders.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.number_orders.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.number_orders.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetNumberOrdersKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.number_orders.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.number_orders.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetNumberOrders<
  TError = Exclude<Awaited<ReturnType<typeof client.number_orders.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.number_orders.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.number_orders.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetNumberOrdersKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.number_orders.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.number_orders.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostNumberOrdersKey() {
  return ['number_orders', '/number_orders', 'POST'] as const
}

export function usePostNumberOrders<
  TError = Exclude<Awaited<ReturnType<typeof client.number_orders.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.number_orders.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.number_orders.post>[0]
      options?: Parameters<typeof client.number_orders.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostNumberOrdersKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.number_orders.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.number_orders.post>[0]
        options?: Parameters<typeof client.number_orders.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.number_orders.post>[0]
            options?: Parameters<typeof client.number_orders.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.number_orders.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetNumberOrdersNumberOrderIdKey(
  params: Parameters<typeof client.number_orders>[0],
) {
  return ['number_orders', '/number_orders/{number_order_id}', params] as const
}

export function useGetNumberOrdersNumberOrderId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.number_orders>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.number_orders>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.number_orders>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.number_orders>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetNumberOrdersNumberOrderIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.number_orders>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.number_orders(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetNumberOrdersNumberOrderId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.number_orders>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.number_orders>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.number_orders>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.number_orders>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetNumberOrdersNumberOrderIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.number_orders>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.number_orders(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPatchNumberOrdersNumberOrderIdKey() {
  return ['number_orders', '/number_orders/{number_order_id}', 'PATCH'] as const
}

export function usePatchNumberOrdersNumberOrderId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.number_orders>['patch']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.number_orders>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.number_orders>['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.number_orders>['patch']>[0]
        options?: Parameters<ReturnType<typeof client.number_orders>['patch']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPatchNumberOrdersNumberOrderIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.number_orders>['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.number_orders>['patch']>[0]
        options?: Parameters<ReturnType<typeof client.number_orders>['patch']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.number_orders>['patch']>[0]
            options?: Parameters<ReturnType<typeof client.number_orders>['patch']>[1]
          }
        },
      ) => {
        const { data, error } = await client.number_orders(params).patch(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetNumberReservationsKey(
  options?: Parameters<typeof client.number_reservations.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['number_reservations', '/number_reservations', keyArgs] as const
}

export function useGetNumberReservations<
  TError = Exclude<Awaited<ReturnType<typeof client.number_reservations.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.number_reservations.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.number_reservations.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetNumberReservationsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.number_reservations.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.number_reservations.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetNumberReservations<
  TError = Exclude<Awaited<ReturnType<typeof client.number_reservations.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.number_reservations.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.number_reservations.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetNumberReservationsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.number_reservations.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.number_reservations.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostNumberReservationsKey() {
  return ['number_reservations', '/number_reservations', 'POST'] as const
}

export function usePostNumberReservations<
  TError = Exclude<Awaited<ReturnType<typeof client.number_reservations.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.number_reservations.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.number_reservations.post>[0]
      options?: Parameters<typeof client.number_reservations.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostNumberReservationsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.number_reservations.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.number_reservations.post>[0]
        options?: Parameters<typeof client.number_reservations.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.number_reservations.post>[0]
            options?: Parameters<typeof client.number_reservations.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.number_reservations.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetNumberReservationsNumberReservationIdKey(
  params: Parameters<typeof client.number_reservations>[0],
) {
  return ['number_reservations', '/number_reservations/{number_reservation_id}', params] as const
}

export function useGetNumberReservationsNumberReservationId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.number_reservations>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.number_reservations>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.number_reservations>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.number_reservations>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetNumberReservationsNumberReservationIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.number_reservations>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.number_reservations(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetNumberReservationsNumberReservationId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.number_reservations>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.number_reservations>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.number_reservations>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.number_reservations>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetNumberReservationsNumberReservationIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.number_reservations>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.number_reservations(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostNumberReservationsNumberReservationIdActionsExtendKey() {
  return [
    'number_reservations',
    '/number_reservations/{number_reservation_id}/actions/extend',
    'POST',
  ] as const
}

export function usePostNumberReservationsNumberReservationIdActionsExtend<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.number_reservations>['actions']['extend']['post']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.number_reservations>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.number_reservations>['actions']['extend']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<typeof client.number_reservations>['actions']['extend']['post']
        >[0]
        options?: Parameters<
          ReturnType<typeof client.number_reservations>['actions']['extend']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostNumberReservationsNumberReservationIdActionsExtendKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.number_reservations>['actions']['extend']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<typeof client.number_reservations>['actions']['extend']['post']
        >[0]
        options?: Parameters<
          ReturnType<typeof client.number_reservations>['actions']['extend']['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<
              ReturnType<typeof client.number_reservations>['actions']['extend']['post']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.number_reservations>['actions']['extend']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .number_reservations(params)
          .actions.extend.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetOtaUpdatesKey(options?: Parameters<typeof client.ota_updates.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['ota_updates', '/ota_updates', keyArgs] as const
}

export function useGetOtaUpdates<
  TError = Exclude<Awaited<ReturnType<typeof client.ota_updates.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.ota_updates.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.ota_updates.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetOtaUpdatesKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.ota_updates.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.ota_updates.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetOtaUpdates<
  TError = Exclude<Awaited<ReturnType<typeof client.ota_updates.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.ota_updates.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.ota_updates.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetOtaUpdatesKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.ota_updates.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.ota_updates.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetOtaUpdatesIdKey(params: Parameters<typeof client.ota_updates>[0]) {
  return ['ota_updates', '/ota_updates/{id}', params] as const
}

export function useGetOtaUpdatesId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.ota_updates>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.ota_updates>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.ota_updates>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.ota_updates>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetOtaUpdatesIdKey(params) : customKey) : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.ota_updates>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.ota_updates(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetOtaUpdatesId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.ota_updates>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.ota_updates>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.ota_updates>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.ota_updates>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetOtaUpdatesIdKey(params) : customKey) : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.ota_updates>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.ota_updates(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetOutboundVoiceProfilesKey(
  options?: Parameters<typeof client.outbound_voice_profiles.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['outbound_voice_profiles', '/outbound_voice_profiles', keyArgs] as const
}

export function useGetOutboundVoiceProfiles<
  TError = Exclude<Awaited<ReturnType<typeof client.outbound_voice_profiles.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.outbound_voice_profiles.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.outbound_voice_profiles.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetOutboundVoiceProfilesKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<typeof client.outbound_voice_profiles.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.outbound_voice_profiles.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetOutboundVoiceProfiles<
  TError = Exclude<Awaited<ReturnType<typeof client.outbound_voice_profiles.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.outbound_voice_profiles.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.outbound_voice_profiles.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetOutboundVoiceProfilesKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<typeof client.outbound_voice_profiles.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.outbound_voice_profiles.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostOutboundVoiceProfilesKey() {
  return ['outbound_voice_profiles', '/outbound_voice_profiles', 'POST'] as const
}

export function usePostOutboundVoiceProfiles<
  TError = Exclude<Awaited<ReturnType<typeof client.outbound_voice_profiles.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.outbound_voice_profiles.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.outbound_voice_profiles.post>[0]
      options?: Parameters<typeof client.outbound_voice_profiles.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostOutboundVoiceProfilesKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.outbound_voice_profiles.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.outbound_voice_profiles.post>[0]
        options?: Parameters<typeof client.outbound_voice_profiles.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.outbound_voice_profiles.post>[0]
            options?: Parameters<typeof client.outbound_voice_profiles.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.outbound_voice_profiles.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetOutboundVoiceProfilesIdKey(
  params: Parameters<typeof client.outbound_voice_profiles>[0],
) {
  return ['outbound_voice_profiles', '/outbound_voice_profiles/{id}', params] as const
}

export function useGetOutboundVoiceProfilesId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.outbound_voice_profiles>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.outbound_voice_profiles>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.outbound_voice_profiles>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.outbound_voice_profiles>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetOutboundVoiceProfilesIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.outbound_voice_profiles>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.outbound_voice_profiles(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetOutboundVoiceProfilesId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.outbound_voice_profiles>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.outbound_voice_profiles>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.outbound_voice_profiles>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.outbound_voice_profiles>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetOutboundVoiceProfilesIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.outbound_voice_profiles>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.outbound_voice_profiles(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getDeleteOutboundVoiceProfilesIdKey() {
  return ['outbound_voice_profiles', '/outbound_voice_profiles/{id}', 'DELETE'] as const
}

export function useDeleteOutboundVoiceProfilesId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.outbound_voice_profiles>['delete']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.outbound_voice_profiles>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.outbound_voice_profiles>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.outbound_voice_profiles>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.outbound_voice_profiles>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteOutboundVoiceProfilesIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.outbound_voice_profiles>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.outbound_voice_profiles>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.outbound_voice_profiles>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.outbound_voice_profiles>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.outbound_voice_profiles>['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client
          .outbound_voice_profiles(params)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPatchOutboundVoiceProfilesIdKey() {
  return ['outbound_voice_profiles', '/outbound_voice_profiles/{id}', 'PATCH'] as const
}

export function usePatchOutboundVoiceProfilesId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.outbound_voice_profiles>['patch']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.outbound_voice_profiles>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.outbound_voice_profiles>['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.outbound_voice_profiles>['patch']>[0]
        options?: Parameters<ReturnType<typeof client.outbound_voice_profiles>['patch']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPatchOutboundVoiceProfilesIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.outbound_voice_profiles>['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.outbound_voice_profiles>['patch']>[0]
        options?: Parameters<ReturnType<typeof client.outbound_voice_profiles>['patch']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.outbound_voice_profiles>['patch']>[0]
            options?: Parameters<ReturnType<typeof client.outbound_voice_profiles>['patch']>[1]
          }
        },
      ) => {
        const { data, error } = await client
          .outbound_voice_profiles(params)
          .patch(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetPhoneNumberBlocksJobsKey(
  options?: Parameters<typeof client.phone_number_blocks.jobs.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['phone_number_blocks', '/phone_number_blocks/jobs', keyArgs] as const
}

export function useGetPhoneNumberBlocksJobs<
  TError = Exclude<Awaited<ReturnType<typeof client.phone_number_blocks.jobs.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.phone_number_blocks.jobs.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.phone_number_blocks.jobs.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetPhoneNumberBlocksJobsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<typeof client.phone_number_blocks.jobs.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.phone_number_blocks.jobs.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetPhoneNumberBlocksJobs<
  TError = Exclude<Awaited<ReturnType<typeof client.phone_number_blocks.jobs.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.phone_number_blocks.jobs.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.phone_number_blocks.jobs.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetPhoneNumberBlocksJobsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<typeof client.phone_number_blocks.jobs.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.phone_number_blocks.jobs.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostPhoneNumberBlocksJobsDeletePhoneNumberBlockKey() {
  return [
    'phone_number_blocks',
    '/phone_number_blocks/jobs/delete_phone_number_block',
    'POST',
  ] as const
}

export function usePostPhoneNumberBlocksJobsDeletePhoneNumberBlock<
  TError = Exclude<
    Awaited<
      ReturnType<typeof client.phone_number_blocks.jobs.delete_phone_number_block.post>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.phone_number_blocks.jobs.delete_phone_number_block.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.phone_number_blocks.jobs.delete_phone_number_block.post>[0]
      options?: Parameters<typeof client.phone_number_blocks.jobs.delete_phone_number_block.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostPhoneNumberBlocksJobsDeletePhoneNumberBlockKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.phone_number_blocks.jobs.delete_phone_number_block.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.phone_number_blocks.jobs.delete_phone_number_block.post>[0]
        options?: Parameters<
          typeof client.phone_number_blocks.jobs.delete_phone_number_block.post
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              typeof client.phone_number_blocks.jobs.delete_phone_number_block.post
            >[0]
            options?: Parameters<
              typeof client.phone_number_blocks.jobs.delete_phone_number_block.post
            >[1]
          }
        },
      ) => {
        const { data, error } =
          await client.phone_number_blocks.jobs.delete_phone_number_block.post(
            arg.body,
            arg.options,
          )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetPhoneNumberBlocksJobsIdKey(
  params: Parameters<typeof client.phone_number_blocks.jobs>[0],
) {
  return ['phone_number_blocks', '/phone_number_blocks/jobs/{id}', params] as const
}

export function useGetPhoneNumberBlocksJobsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.phone_number_blocks.jobs>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.phone_number_blocks.jobs>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.phone_number_blocks.jobs>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.phone_number_blocks.jobs>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetPhoneNumberBlocksJobsIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.phone_number_blocks.jobs>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.phone_number_blocks.jobs(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetPhoneNumberBlocksJobsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.phone_number_blocks.jobs>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.phone_number_blocks.jobs>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.phone_number_blocks.jobs>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.phone_number_blocks.jobs>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetPhoneNumberBlocksJobsIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.phone_number_blocks.jobs>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.phone_number_blocks.jobs(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetPhoneNumbersKey(options?: Parameters<typeof client.phone_numbers.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['phone_numbers', '/phone_numbers', keyArgs] as const
}

export function useGetPhoneNumbers<
  TError = Exclude<Awaited<ReturnType<typeof client.phone_numbers.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.phone_numbers.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.phone_numbers.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetPhoneNumbersKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.phone_numbers.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.phone_numbers.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetPhoneNumbers<
  TError = Exclude<Awaited<ReturnType<typeof client.phone_numbers.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.phone_numbers.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.phone_numbers.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetPhoneNumbersKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.phone_numbers.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.phone_numbers.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetPhoneNumbersCsvDownloadsKey(
  options?: Parameters<typeof client.phone_numbers.csv_downloads.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['phone_numbers', '/phone_numbers/csv_downloads', keyArgs] as const
}

export function useGetPhoneNumbersCsvDownloads<
  TError = Exclude<
    Awaited<ReturnType<typeof client.phone_numbers.csv_downloads.get>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.phone_numbers.csv_downloads.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.phone_numbers.csv_downloads.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetPhoneNumbersCsvDownloadsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<typeof client.phone_numbers.csv_downloads.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.phone_numbers.csv_downloads.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetPhoneNumbersCsvDownloads<
  TError = Exclude<
    Awaited<ReturnType<typeof client.phone_numbers.csv_downloads.get>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.phone_numbers.csv_downloads.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.phone_numbers.csv_downloads.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetPhoneNumbersCsvDownloadsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<typeof client.phone_numbers.csv_downloads.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.phone_numbers.csv_downloads.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostPhoneNumbersCsvDownloadsKey() {
  return ['phone_numbers', '/phone_numbers/csv_downloads', 'POST'] as const
}

export function usePostPhoneNumbersCsvDownloads<
  TError = Exclude<
    Awaited<ReturnType<typeof client.phone_numbers.csv_downloads.post>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.phone_numbers.csv_downloads.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body?: Parameters<typeof client.phone_numbers.csv_downloads.post>[0]
      options?: Parameters<typeof client.phone_numbers.csv_downloads.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostPhoneNumbersCsvDownloadsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.phone_numbers.csv_downloads.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<typeof client.phone_numbers.csv_downloads.post>[0]
        options?: Parameters<typeof client.phone_numbers.csv_downloads.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<typeof client.phone_numbers.csv_downloads.post>[0]
            options?: Parameters<typeof client.phone_numbers.csv_downloads.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.phone_numbers.csv_downloads.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetPhoneNumbersCsvDownloadsIdKey(
  params: Parameters<typeof client.phone_numbers.csv_downloads>[0],
) {
  return ['phone_numbers', '/phone_numbers/csv_downloads/{id}', params] as const
}

export function useGetPhoneNumbersCsvDownloadsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.phone_numbers.csv_downloads>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.phone_numbers.csv_downloads>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.phone_numbers.csv_downloads>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.phone_numbers.csv_downloads>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetPhoneNumbersCsvDownloadsIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.phone_numbers.csv_downloads>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.phone_numbers.csv_downloads(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetPhoneNumbersCsvDownloadsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.phone_numbers.csv_downloads>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.phone_numbers.csv_downloads>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.phone_numbers.csv_downloads>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.phone_numbers.csv_downloads>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetPhoneNumbersCsvDownloadsIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.phone_numbers.csv_downloads>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.phone_numbers.csv_downloads(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetPhoneNumbersInboundChannelsKey() {
  return ['phone_numbers', '/phone_numbers/inbound_channels'] as const
}

export function useGetPhoneNumbersInboundChannels<
  TError = Exclude<
    Awaited<ReturnType<typeof client.phone_numbers.inbound_channels.get>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.phone_numbers.inbound_channels.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.phone_numbers.inbound_channels.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetPhoneNumbersInboundChannelsKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<typeof client.phone_numbers.inbound_channels.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.phone_numbers.inbound_channels.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetPhoneNumbersInboundChannels<
  TError = Exclude<
    Awaited<ReturnType<typeof client.phone_numbers.inbound_channels.get>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.phone_numbers.inbound_channels.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.phone_numbers.inbound_channels.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetPhoneNumbersInboundChannelsKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<typeof client.phone_numbers.inbound_channels.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.phone_numbers.inbound_channels.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPatchPhoneNumbersInboundChannelsKey() {
  return ['phone_numbers', '/phone_numbers/inbound_channels', 'PATCH'] as const
}

export function usePatchPhoneNumbersInboundChannels<
  TError = Exclude<
    Awaited<ReturnType<typeof client.phone_numbers.inbound_channels.patch>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.phone_numbers.inbound_channels.patch>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.phone_numbers.inbound_channels.patch>[0]
      options?: Parameters<typeof client.phone_numbers.inbound_channels.patch>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPatchPhoneNumbersInboundChannelsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.phone_numbers.inbound_channels.patch>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.phone_numbers.inbound_channels.patch>[0]
        options?: Parameters<typeof client.phone_numbers.inbound_channels.patch>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.phone_numbers.inbound_channels.patch>[0]
            options?: Parameters<typeof client.phone_numbers.inbound_channels.patch>[1]
          }
        },
      ) => {
        const { data, error } = await client.phone_numbers.inbound_channels.patch(
          arg.body,
          arg.options,
        )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetPhoneNumbersJobsKey(
  options?: Parameters<typeof client.phone_numbers.jobs.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['phone_numbers', '/phone_numbers/jobs', keyArgs] as const
}

export function useGetPhoneNumbersJobs<
  TError = Exclude<Awaited<ReturnType<typeof client.phone_numbers.jobs.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.phone_numbers.jobs.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.phone_numbers.jobs.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetPhoneNumbersJobsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.phone_numbers.jobs.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.phone_numbers.jobs.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetPhoneNumbersJobs<
  TError = Exclude<Awaited<ReturnType<typeof client.phone_numbers.jobs.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.phone_numbers.jobs.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.phone_numbers.jobs.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetPhoneNumbersJobsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.phone_numbers.jobs.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.phone_numbers.jobs.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostPhoneNumbersJobsDeletePhoneNumbersKey() {
  return ['phone_numbers', '/phone_numbers/jobs/delete_phone_numbers', 'POST'] as const
}

export function usePostPhoneNumbersJobsDeletePhoneNumbers<
  TError = Exclude<
    Awaited<ReturnType<typeof client.phone_numbers.jobs.delete_phone_numbers.post>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.phone_numbers.jobs.delete_phone_numbers.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.phone_numbers.jobs.delete_phone_numbers.post>[0]
      options?: Parameters<typeof client.phone_numbers.jobs.delete_phone_numbers.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostPhoneNumbersJobsDeletePhoneNumbersKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.phone_numbers.jobs.delete_phone_numbers.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.phone_numbers.jobs.delete_phone_numbers.post>[0]
        options?: Parameters<typeof client.phone_numbers.jobs.delete_phone_numbers.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.phone_numbers.jobs.delete_phone_numbers.post>[0]
            options?: Parameters<typeof client.phone_numbers.jobs.delete_phone_numbers.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.phone_numbers.jobs.delete_phone_numbers.post(
          arg.body,
          arg.options,
        )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostPhoneNumbersJobsUpdateEmergencySettingsKey() {
  return ['phone_numbers', '/phone_numbers/jobs/update_emergency_settings', 'POST'] as const
}

export function usePostPhoneNumbersJobsUpdateEmergencySettings<
  TError = Exclude<
    Awaited<ReturnType<typeof client.phone_numbers.jobs.update_emergency_settings.post>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.phone_numbers.jobs.update_emergency_settings.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.phone_numbers.jobs.update_emergency_settings.post>[0]
      options?: Parameters<typeof client.phone_numbers.jobs.update_emergency_settings.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostPhoneNumbersJobsUpdateEmergencySettingsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.phone_numbers.jobs.update_emergency_settings.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.phone_numbers.jobs.update_emergency_settings.post>[0]
        options?: Parameters<typeof client.phone_numbers.jobs.update_emergency_settings.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.phone_numbers.jobs.update_emergency_settings.post>[0]
            options?: Parameters<typeof client.phone_numbers.jobs.update_emergency_settings.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.phone_numbers.jobs.update_emergency_settings.post(
          arg.body,
          arg.options,
        )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostPhoneNumbersJobsUpdatePhoneNumbersKey() {
  return ['phone_numbers', '/phone_numbers/jobs/update_phone_numbers', 'POST'] as const
}

export function usePostPhoneNumbersJobsUpdatePhoneNumbers<
  TError = Exclude<
    Awaited<ReturnType<typeof client.phone_numbers.jobs.update_phone_numbers.post>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.phone_numbers.jobs.update_phone_numbers.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.phone_numbers.jobs.update_phone_numbers.post>[0]
      options?: Parameters<typeof client.phone_numbers.jobs.update_phone_numbers.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostPhoneNumbersJobsUpdatePhoneNumbersKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.phone_numbers.jobs.update_phone_numbers.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.phone_numbers.jobs.update_phone_numbers.post>[0]
        options?: Parameters<typeof client.phone_numbers.jobs.update_phone_numbers.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.phone_numbers.jobs.update_phone_numbers.post>[0]
            options?: Parameters<typeof client.phone_numbers.jobs.update_phone_numbers.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.phone_numbers.jobs.update_phone_numbers.post(
          arg.body,
          arg.options,
        )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetPhoneNumbersJobsIdKey(
  params: Parameters<typeof client.phone_numbers.jobs>[0],
) {
  return ['phone_numbers', '/phone_numbers/jobs/{id}', params] as const
}

export function useGetPhoneNumbersJobsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.phone_numbers.jobs>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.phone_numbers.jobs>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.phone_numbers.jobs>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.phone_numbers.jobs>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetPhoneNumbersJobsIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.phone_numbers.jobs>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.phone_numbers.jobs(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetPhoneNumbersJobsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.phone_numbers.jobs>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.phone_numbers.jobs>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.phone_numbers.jobs>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.phone_numbers.jobs>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetPhoneNumbersJobsIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.phone_numbers.jobs>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.phone_numbers.jobs(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetPhoneNumbersMessagingKey(
  options?: Parameters<typeof client.phone_numbers.messaging.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['phone_numbers', '/phone_numbers/messaging', keyArgs] as const
}

export function useGetPhoneNumbersMessaging<
  TError = Exclude<Awaited<ReturnType<typeof client.phone_numbers.messaging.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.phone_numbers.messaging.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.phone_numbers.messaging.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetPhoneNumbersMessagingKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<typeof client.phone_numbers.messaging.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.phone_numbers.messaging.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetPhoneNumbersMessaging<
  TError = Exclude<Awaited<ReturnType<typeof client.phone_numbers.messaging.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.phone_numbers.messaging.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.phone_numbers.messaging.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetPhoneNumbersMessagingKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<typeof client.phone_numbers.messaging.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.phone_numbers.messaging.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetPhoneNumbersVoiceKey(
  options?: Parameters<typeof client.phone_numbers.voice.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['phone_numbers', '/phone_numbers/voice', keyArgs] as const
}

export function useGetPhoneNumbersVoice<
  TError = Exclude<Awaited<ReturnType<typeof client.phone_numbers.voice.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.phone_numbers.voice.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.phone_numbers.voice.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetPhoneNumbersVoiceKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.phone_numbers.voice.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.phone_numbers.voice.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetPhoneNumbersVoice<
  TError = Exclude<Awaited<ReturnType<typeof client.phone_numbers.voice.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.phone_numbers.voice.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.phone_numbers.voice.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetPhoneNumbersVoiceKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.phone_numbers.voice.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.phone_numbers.voice.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetPhoneNumbersIdKey(params: Parameters<typeof client.phone_numbers>[0]) {
  return ['phone_numbers', '/phone_numbers/{id}', params] as const
}

export function useGetPhoneNumbersId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.phone_numbers>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.phone_numbers>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.phone_numbers>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.phone_numbers>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetPhoneNumbersIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.phone_numbers>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.phone_numbers(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetPhoneNumbersId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.phone_numbers>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.phone_numbers>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.phone_numbers>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.phone_numbers>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetPhoneNumbersIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.phone_numbers>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.phone_numbers(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getDeletePhoneNumbersIdKey() {
  return ['phone_numbers', '/phone_numbers/{id}', 'DELETE'] as const
}

export function useDeletePhoneNumbersId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.phone_numbers>['delete']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.phone_numbers>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.phone_numbers>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.phone_numbers>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.phone_numbers>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeletePhoneNumbersIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.phone_numbers>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.phone_numbers>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.phone_numbers>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.phone_numbers>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.phone_numbers>['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client.phone_numbers(params).delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPatchPhoneNumbersIdKey() {
  return ['phone_numbers', '/phone_numbers/{id}', 'PATCH'] as const
}

export function usePatchPhoneNumbersId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.phone_numbers>['patch']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.phone_numbers>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.phone_numbers>['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.phone_numbers>['patch']>[0]
        options?: Parameters<ReturnType<typeof client.phone_numbers>['patch']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPatchPhoneNumbersIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.phone_numbers>['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.phone_numbers>['patch']>[0]
        options?: Parameters<ReturnType<typeof client.phone_numbers>['patch']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.phone_numbers>['patch']>[0]
            options?: Parameters<ReturnType<typeof client.phone_numbers>['patch']>[1]
          }
        },
      ) => {
        const { data, error } = await client.phone_numbers(params).patch(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostPhoneNumbersIdActionsEnableEmergencyKey() {
  return ['phone_numbers', '/phone_numbers/{id}/actions/enable_emergency', 'POST'] as const
}

export function usePostPhoneNumbersIdActionsEnableEmergency<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.phone_numbers>['actions']['enable_emergency']['post']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.phone_numbers>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.phone_numbers>['actions']['enable_emergency']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<typeof client.phone_numbers>['actions']['enable_emergency']['post']
        >[0]
        options?: Parameters<
          ReturnType<typeof client.phone_numbers>['actions']['enable_emergency']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostPhoneNumbersIdActionsEnableEmergencyKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.phone_numbers>['actions']['enable_emergency']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<typeof client.phone_numbers>['actions']['enable_emergency']['post']
        >[0]
        options?: Parameters<
          ReturnType<typeof client.phone_numbers>['actions']['enable_emergency']['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              ReturnType<typeof client.phone_numbers>['actions']['enable_emergency']['post']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.phone_numbers>['actions']['enable_emergency']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .phone_numbers(params)
          .actions.enable_emergency.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetPhoneNumbersIdMessagingKey(
  params: Parameters<typeof client.phone_numbers>[0],
) {
  return ['phone_numbers', '/phone_numbers/{id}/messaging', params] as const
}

export function useGetPhoneNumbersIdMessaging<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.phone_numbers>['messaging']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.phone_numbers>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.phone_numbers>['messaging']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.phone_numbers>['messaging']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetPhoneNumbersIdMessagingKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.phone_numbers>['messaging']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.phone_numbers(params).messaging.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetPhoneNumbersIdMessaging<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.phone_numbers>['messaging']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.phone_numbers>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.phone_numbers>['messaging']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.phone_numbers>['messaging']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetPhoneNumbersIdMessagingKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.phone_numbers>['messaging']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.phone_numbers(params).messaging.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPatchPhoneNumbersIdMessagingKey() {
  return ['phone_numbers', '/phone_numbers/{id}/messaging', 'PATCH'] as const
}

export function usePatchPhoneNumbersIdMessaging<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.phone_numbers>['messaging']['patch']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.phone_numbers>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.phone_numbers>['messaging']['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.phone_numbers>['messaging']['patch']>[0]
        options?: Parameters<ReturnType<typeof client.phone_numbers>['messaging']['patch']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPatchPhoneNumbersIdMessagingKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.phone_numbers>['messaging']['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.phone_numbers>['messaging']['patch']>[0]
        options?: Parameters<ReturnType<typeof client.phone_numbers>['messaging']['patch']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.phone_numbers>['messaging']['patch']>[0]
            options?: Parameters<ReturnType<typeof client.phone_numbers>['messaging']['patch']>[1]
          }
        },
      ) => {
        const { data, error } = await client
          .phone_numbers(params)
          .messaging.patch(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetPhoneNumbersIdVoiceKey(params: Parameters<typeof client.phone_numbers>[0]) {
  return ['phone_numbers', '/phone_numbers/{id}/voice', params] as const
}

export function useGetPhoneNumbersIdVoice<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.phone_numbers>['voice']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.phone_numbers>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.phone_numbers>['voice']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.phone_numbers>['voice']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetPhoneNumbersIdVoiceKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.phone_numbers>['voice']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.phone_numbers(params).voice.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetPhoneNumbersIdVoice<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.phone_numbers>['voice']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.phone_numbers>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.phone_numbers>['voice']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.phone_numbers>['voice']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetPhoneNumbersIdVoiceKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.phone_numbers>['voice']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.phone_numbers(params).voice.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPatchPhoneNumbersIdVoiceKey() {
  return ['phone_numbers', '/phone_numbers/{id}/voice', 'PATCH'] as const
}

export function usePatchPhoneNumbersIdVoice<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.phone_numbers>['voice']['patch']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.phone_numbers>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.phone_numbers>['voice']['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.phone_numbers>['voice']['patch']>[0]
        options?: Parameters<ReturnType<typeof client.phone_numbers>['voice']['patch']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPatchPhoneNumbersIdVoiceKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.phone_numbers>['voice']['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.phone_numbers>['voice']['patch']>[0]
        options?: Parameters<ReturnType<typeof client.phone_numbers>['voice']['patch']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.phone_numbers>['voice']['patch']>[0]
            options?: Parameters<ReturnType<typeof client.phone_numbers>['voice']['patch']>[1]
          }
        },
      ) => {
        const { data, error } = await client
          .phone_numbers(params)
          .voice.patch(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostPortabilityChecksKey() {
  return ['portability_checks', '/portability_checks', 'POST'] as const
}

export function usePostPortabilityChecks<
  TError = Exclude<Awaited<ReturnType<typeof client.portability_checks.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.portability_checks.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.portability_checks.post>[0]
      options?: Parameters<typeof client.portability_checks.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostPortabilityChecksKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.portability_checks.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.portability_checks.post>[0]
        options?: Parameters<typeof client.portability_checks.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.portability_checks.post>[0]
            options?: Parameters<typeof client.portability_checks.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.portability_checks.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetPortingOrdersKey(options?: Parameters<typeof client.porting_orders.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['porting_orders', '/porting_orders', keyArgs] as const
}

export function useGetPortingOrders<
  TError = Exclude<Awaited<ReturnType<typeof client.porting_orders.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.porting_orders.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.porting_orders.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetPortingOrdersKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.porting_orders.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.porting_orders.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetPortingOrders<
  TError = Exclude<Awaited<ReturnType<typeof client.porting_orders.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.porting_orders.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.porting_orders.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetPortingOrdersKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.porting_orders.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.porting_orders.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostPortingOrdersKey() {
  return ['porting_orders', '/porting_orders', 'POST'] as const
}

export function usePostPortingOrders<
  TError = Exclude<Awaited<ReturnType<typeof client.porting_orders.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.porting_orders.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.porting_orders.post>[0]
      options?: Parameters<typeof client.porting_orders.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostPortingOrdersKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.porting_orders.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.porting_orders.post>[0]
        options?: Parameters<typeof client.porting_orders.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.porting_orders.post>[0]
            options?: Parameters<typeof client.porting_orders.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.porting_orders.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetPortingOrdersExceptionTypesKey() {
  return ['porting_orders', '/porting_orders/exception_types'] as const
}

export function useGetPortingOrdersExceptionTypes<
  TError = Exclude<
    Awaited<ReturnType<typeof client.porting_orders.exception_types.get>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.porting_orders.exception_types.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.porting_orders.exception_types.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetPortingOrdersExceptionTypesKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<typeof client.porting_orders.exception_types.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.porting_orders.exception_types.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetPortingOrdersExceptionTypes<
  TError = Exclude<
    Awaited<ReturnType<typeof client.porting_orders.exception_types.get>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.porting_orders.exception_types.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.porting_orders.exception_types.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetPortingOrdersExceptionTypesKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<typeof client.porting_orders.exception_types.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.porting_orders.exception_types.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetPortingOrdersIdKey(
  params: Parameters<typeof client.porting_orders>[0],
  options?: Parameters<ReturnType<typeof client.porting_orders>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['porting_orders', '/porting_orders/{id}', params, keyArgs] as const
}

export function useGetPortingOrdersId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.porting_orders>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.porting_orders>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.porting_orders>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.porting_orders>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetPortingOrdersIdKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.porting_orders>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.porting_orders(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetPortingOrdersId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.porting_orders>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.porting_orders>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.porting_orders>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.porting_orders>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetPortingOrdersIdKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.porting_orders>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.porting_orders(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getDeletePortingOrdersIdKey() {
  return ['porting_orders', '/porting_orders/{id}', 'DELETE'] as const
}

export function useDeletePortingOrdersId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.porting_orders>['delete']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.porting_orders>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.porting_orders>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.porting_orders>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.porting_orders>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeletePortingOrdersIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.porting_orders>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.porting_orders>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.porting_orders>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.porting_orders>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.porting_orders>['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client.porting_orders(params).delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPatchPortingOrdersIdKey() {
  return ['porting_orders', '/porting_orders/{id}', 'PATCH'] as const
}

export function usePatchPortingOrdersId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.porting_orders>['patch']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.porting_orders>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.porting_orders>['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.porting_orders>['patch']>[0]
        options?: Parameters<ReturnType<typeof client.porting_orders>['patch']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPatchPortingOrdersIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.porting_orders>['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.porting_orders>['patch']>[0]
        options?: Parameters<ReturnType<typeof client.porting_orders>['patch']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.porting_orders>['patch']>[0]
            options?: Parameters<ReturnType<typeof client.porting_orders>['patch']>[1]
          }
        },
      ) => {
        const { data, error } = await client.porting_orders(params).patch(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostPortingOrdersIdActionsActivateKey() {
  return ['porting_orders', '/porting_orders/{id}/actions/activate', 'POST'] as const
}

export function usePostPortingOrdersIdActionsActivate<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.porting_orders>['actions']['activate']['post']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.porting_orders>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.porting_orders>['actions']['activate']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<typeof client.porting_orders>['actions']['activate']['post']
        >[0]
        options?: Parameters<
          ReturnType<typeof client.porting_orders>['actions']['activate']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostPortingOrdersIdActionsActivateKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.porting_orders>['actions']['activate']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<typeof client.porting_orders>['actions']['activate']['post']
        >[0]
        options?: Parameters<
          ReturnType<typeof client.porting_orders>['actions']['activate']['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<
              ReturnType<typeof client.porting_orders>['actions']['activate']['post']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.porting_orders>['actions']['activate']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .porting_orders(params)
          .actions.activate.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostPortingOrdersIdActionsCancelKey() {
  return ['porting_orders', '/porting_orders/{id}/actions/cancel', 'POST'] as const
}

export function usePostPortingOrdersIdActionsCancel<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.porting_orders>['actions']['cancel']['post']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.porting_orders>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.porting_orders>['actions']['cancel']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.porting_orders>['actions']['cancel']['post']>[0]
        options?: Parameters<
          ReturnType<typeof client.porting_orders>['actions']['cancel']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostPortingOrdersIdActionsCancelKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.porting_orders>['actions']['cancel']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.porting_orders>['actions']['cancel']['post']>[0]
        options?: Parameters<
          ReturnType<typeof client.porting_orders>['actions']['cancel']['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<
              ReturnType<typeof client.porting_orders>['actions']['cancel']['post']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.porting_orders>['actions']['cancel']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .porting_orders(params)
          .actions.cancel.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostPortingOrdersIdActionsConfirmKey() {
  return ['porting_orders', '/porting_orders/{id}/actions/confirm', 'POST'] as const
}

export function usePostPortingOrdersIdActionsConfirm<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.porting_orders>['actions']['confirm']['post']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.porting_orders>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.porting_orders>['actions']['confirm']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.porting_orders>['actions']['confirm']['post']>[0]
        options?: Parameters<
          ReturnType<typeof client.porting_orders>['actions']['confirm']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostPortingOrdersIdActionsConfirmKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.porting_orders>['actions']['confirm']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.porting_orders>['actions']['confirm']['post']>[0]
        options?: Parameters<
          ReturnType<typeof client.porting_orders>['actions']['confirm']['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<
              ReturnType<typeof client.porting_orders>['actions']['confirm']['post']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.porting_orders>['actions']['confirm']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .porting_orders(params)
          .actions.confirm.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetPortingOrdersIdActivationJobsKey(
  params: Parameters<typeof client.porting_orders>[0],
  options?: Parameters<ReturnType<typeof client.porting_orders>['activation_jobs']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['porting_orders', '/porting_orders/{id}/activation_jobs', params, keyArgs] as const
}

export function useGetPortingOrdersIdActivationJobs<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.porting_orders>['activation_jobs']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.porting_orders>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.porting_orders>['activation_jobs']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.porting_orders>['activation_jobs']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetPortingOrdersIdActivationJobsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.porting_orders>['activation_jobs']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .porting_orders(params)
          .activation_jobs.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetPortingOrdersIdActivationJobs<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.porting_orders>['activation_jobs']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.porting_orders>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.porting_orders>['activation_jobs']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.porting_orders>['activation_jobs']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetPortingOrdersIdActivationJobsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.porting_orders>['activation_jobs']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .porting_orders(params)
          .activation_jobs.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetPortingOrdersIdActivationJobsActivationJobIdKey(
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

export function useGetPortingOrdersIdActivationJobsActivationJobId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.porting_orders>['activation_jobs']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.porting_orders>[0],
  params2: Parameters<ReturnType<typeof client.porting_orders>['activation_jobs']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.porting_orders>['activation_jobs']>['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.porting_orders>['activation_jobs']>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetPortingOrdersIdActivationJobsActivationJobIdKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.porting_orders>['activation_jobs']>['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .porting_orders(params)
          .activation_jobs(params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetPortingOrdersIdActivationJobsActivationJobId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.porting_orders>['activation_jobs']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.porting_orders>[0],
  params2: Parameters<ReturnType<typeof client.porting_orders>['activation_jobs']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.porting_orders>['activation_jobs']>['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.porting_orders>['activation_jobs']>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetPortingOrdersIdActivationJobsActivationJobIdKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.porting_orders>['activation_jobs']>['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .porting_orders(params)
          .activation_jobs(params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetPortingOrdersIdCommentsKey(
  params: Parameters<typeof client.porting_orders>[0],
  options?: Parameters<ReturnType<typeof client.porting_orders>['comments']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['porting_orders', '/porting_orders/{id}/comments', params, keyArgs] as const
}

export function useGetPortingOrdersIdComments<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.porting_orders>['comments']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.porting_orders>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.porting_orders>['comments']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.porting_orders>['comments']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetPortingOrdersIdCommentsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.porting_orders>['comments']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.porting_orders(params).comments.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetPortingOrdersIdComments<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.porting_orders>['comments']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.porting_orders>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.porting_orders>['comments']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.porting_orders>['comments']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetPortingOrdersIdCommentsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.porting_orders>['comments']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.porting_orders(params).comments.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostPortingOrdersIdCommentsKey() {
  return ['porting_orders', '/porting_orders/{id}/comments', 'POST'] as const
}

export function usePostPortingOrdersIdComments<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.porting_orders>['comments']['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.porting_orders>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.porting_orders>['comments']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.porting_orders>['comments']['post']>[0]
        options?: Parameters<ReturnType<typeof client.porting_orders>['comments']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostPortingOrdersIdCommentsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.porting_orders>['comments']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.porting_orders>['comments']['post']>[0]
        options?: Parameters<ReturnType<typeof client.porting_orders>['comments']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.porting_orders>['comments']['post']>[0]
            options?: Parameters<ReturnType<typeof client.porting_orders>['comments']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client
          .porting_orders(params)
          .comments.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetPortingOrdersIdLoaTemplateKey(
  params: Parameters<typeof client.porting_orders>[0],
) {
  return ['porting_orders', '/porting_orders/{id}/loa_template', params] as const
}

export function useGetPortingOrdersIdLoaTemplate<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.porting_orders>['loa_template']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.porting_orders>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.porting_orders>['loa_template']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.porting_orders>['loa_template']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetPortingOrdersIdLoaTemplateKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.porting_orders>['loa_template']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.porting_orders(params).loa_template.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetPortingOrdersIdLoaTemplate<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.porting_orders>['loa_template']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.porting_orders>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.porting_orders>['loa_template']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.porting_orders>['loa_template']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetPortingOrdersIdLoaTemplateKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.porting_orders>['loa_template']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.porting_orders(params).loa_template.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetPortingPhoneNumbersKey(
  options?: Parameters<typeof client.porting_phone_numbers.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['porting_phone_numbers', '/porting_phone_numbers', keyArgs] as const
}

export function useGetPortingPhoneNumbers<
  TError = Exclude<Awaited<ReturnType<typeof client.porting_phone_numbers.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.porting_phone_numbers.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.porting_phone_numbers.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetPortingPhoneNumbersKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<typeof client.porting_phone_numbers.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.porting_phone_numbers.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetPortingPhoneNumbers<
  TError = Exclude<Awaited<ReturnType<typeof client.porting_phone_numbers.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.porting_phone_numbers.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.porting_phone_numbers.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetPortingPhoneNumbersKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<typeof client.porting_phone_numbers.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.porting_phone_numbers.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetPortoutsKey(options?: Parameters<typeof client.portouts.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['portouts', '/portouts', keyArgs] as const
}

export function useGetPortouts<
  TError = Exclude<Awaited<ReturnType<typeof client.portouts.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.portouts.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.portouts.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetPortoutsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.portouts.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.portouts.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetPortouts<
  TError = Exclude<Awaited<ReturnType<typeof client.portouts.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.portouts.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.portouts.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetPortoutsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.portouts.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.portouts.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetPortoutsIdKey(params: Parameters<typeof client.portouts>[0]) {
  return ['portouts', '/portouts/{id}', params] as const
}

export function useGetPortoutsId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.portouts>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.portouts>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.portouts>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.portouts>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetPortoutsIdKey(params) : customKey) : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.portouts>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.portouts(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetPortoutsId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.portouts>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.portouts>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.portouts>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.portouts>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetPortoutsIdKey(params) : customKey) : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.portouts>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.portouts(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetPortoutsIdCommentsKey(params: Parameters<typeof client.portouts>[0]) {
  return ['portouts', '/portouts/{id}/comments', params] as const
}

export function useGetPortoutsIdComments<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.portouts>['comments']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.portouts>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.portouts>['comments']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.portouts>['comments']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetPortoutsIdCommentsKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.portouts>['comments']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.portouts(params).comments.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetPortoutsIdComments<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.portouts>['comments']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.portouts>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.portouts>['comments']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.portouts>['comments']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetPortoutsIdCommentsKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.portouts>['comments']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.portouts(params).comments.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostPortoutsIdCommentsKey() {
  return ['portouts', '/portouts/{id}/comments', 'POST'] as const
}

export function usePostPortoutsIdComments<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.portouts>['comments']['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.portouts>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.portouts>['comments']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.portouts>['comments']['post']>[0]
        options?: Parameters<ReturnType<typeof client.portouts>['comments']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostPortoutsIdCommentsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.portouts>['comments']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.portouts>['comments']['post']>[0]
        options?: Parameters<ReturnType<typeof client.portouts>['comments']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.portouts>['comments']['post']>[0]
            options?: Parameters<ReturnType<typeof client.portouts>['comments']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.portouts(params).comments.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPatchPortoutsIdStatusKey() {
  return ['portouts', '/portouts/{id}/{status}', 'PATCH'] as const
}

export function usePatchPortoutsIdStatus<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.portouts>>['patch']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.portouts>[0],
  params2: Parameters<ReturnType<typeof client.portouts>>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.portouts>>['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<ReturnType<typeof client.portouts>>['patch']>[0]
        options?: Parameters<ReturnType<ReturnType<typeof client.portouts>>['patch']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPatchPortoutsIdStatusKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.portouts>>['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<ReturnType<typeof client.portouts>>['patch']>[0]
        options?: Parameters<ReturnType<ReturnType<typeof client.portouts>>['patch']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<ReturnType<typeof client.portouts>>['patch']>[0]
            options?: Parameters<ReturnType<ReturnType<typeof client.portouts>>['patch']>[1]
          }
        },
      ) => {
        const { data, error } = await client.portouts(params)(params2).patch(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetPrivateWirelessGatewaysKey(
  options?: Parameters<typeof client.private_wireless_gateways.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['private_wireless_gateways', '/private_wireless_gateways', keyArgs] as const
}

export function useGetPrivateWirelessGateways<
  TError = Exclude<Awaited<ReturnType<typeof client.private_wireless_gateways.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.private_wireless_gateways.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.private_wireless_gateways.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetPrivateWirelessGatewaysKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<typeof client.private_wireless_gateways.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.private_wireless_gateways.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetPrivateWirelessGateways<
  TError = Exclude<Awaited<ReturnType<typeof client.private_wireless_gateways.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.private_wireless_gateways.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.private_wireless_gateways.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetPrivateWirelessGatewaysKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<typeof client.private_wireless_gateways.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.private_wireless_gateways.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostPrivateWirelessGatewaysKey() {
  return ['private_wireless_gateways', '/private_wireless_gateways', 'POST'] as const
}

export function usePostPrivateWirelessGateways<
  TError = Exclude<
    Awaited<ReturnType<typeof client.private_wireless_gateways.post>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.private_wireless_gateways.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.private_wireless_gateways.post>[0]
      options?: Parameters<typeof client.private_wireless_gateways.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostPrivateWirelessGatewaysKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.private_wireless_gateways.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.private_wireless_gateways.post>[0]
        options?: Parameters<typeof client.private_wireless_gateways.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.private_wireless_gateways.post>[0]
            options?: Parameters<typeof client.private_wireless_gateways.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.private_wireless_gateways.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetPrivateWirelessGatewaysIdKey(
  params: Parameters<typeof client.private_wireless_gateways>[0],
) {
  return ['private_wireless_gateways', '/private_wireless_gateways/{id}', params] as const
}

export function useGetPrivateWirelessGatewaysId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.private_wireless_gateways>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.private_wireless_gateways>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.private_wireless_gateways>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.private_wireless_gateways>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetPrivateWirelessGatewaysIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.private_wireless_gateways>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.private_wireless_gateways(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetPrivateWirelessGatewaysId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.private_wireless_gateways>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.private_wireless_gateways>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.private_wireless_gateways>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.private_wireless_gateways>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetPrivateWirelessGatewaysIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.private_wireless_gateways>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.private_wireless_gateways(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getDeletePrivateWirelessGatewaysIdKey() {
  return ['private_wireless_gateways', '/private_wireless_gateways/{id}', 'DELETE'] as const
}

export function useDeletePrivateWirelessGatewaysId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.private_wireless_gateways>['delete']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.private_wireless_gateways>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.private_wireless_gateways>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.private_wireless_gateways>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.private_wireless_gateways>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeletePrivateWirelessGatewaysIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.private_wireless_gateways>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.private_wireless_gateways>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.private_wireless_gateways>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.private_wireless_gateways>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.private_wireless_gateways>['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client
          .private_wireless_gateways(params)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetQueuesQueueNameKey(params: Parameters<typeof client.queues>[0]) {
  return ['queues', '/queues/{queue_name}', params] as const
}

export function useGetQueuesQueueName<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.queues>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.queues>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.queues>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.queues>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetQueuesQueueNameKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.queues>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.queues(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetQueuesQueueName<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.queues>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.queues>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.queues>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.queues>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetQueuesQueueNameKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.queues>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.queues(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetQueuesQueueNameCallsKey(
  params: Parameters<typeof client.queues>[0],
  options?: Parameters<ReturnType<typeof client.queues>['calls']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['queues', '/queues/{queue_name}/calls', params, keyArgs] as const
}

export function useGetQueuesQueueNameCalls<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.queues>['calls']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.queues>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.queues>['calls']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.queues>['calls']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetQueuesQueueNameCallsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.queues>['calls']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.queues(params).calls.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetQueuesQueueNameCalls<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.queues>['calls']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.queues>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.queues>['calls']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.queues>['calls']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetQueuesQueueNameCallsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.queues>['calls']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.queues(params).calls.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetQueuesQueueNameCallsCallControlIdKey(
  params: Parameters<typeof client.queues>[0],
  params2: Parameters<ReturnType<typeof client.queues>['calls']>[0],
) {
  return ['queues', '/queues/{queue_name}/calls/{call_control_id}', params, params2] as const
}

export function useGetQueuesQueueNameCallsCallControlId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.queues>['calls']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.queues>[0],
  params2: Parameters<ReturnType<typeof client.queues>['calls']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.queues>['calls']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<ReturnType<typeof client.queues>['calls']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetQueuesQueueNameCallsCallControlIdKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.queues>['calls']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.queues(params).calls(params2).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetQueuesQueueNameCallsCallControlId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.queues>['calls']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.queues>[0],
  params2: Parameters<ReturnType<typeof client.queues>['calls']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.queues>['calls']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<ReturnType<typeof client.queues>['calls']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetQueuesQueueNameCallsCallControlIdKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.queues>['calls']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.queues(params).calls(params2).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetRecordingsKey(options?: Parameters<typeof client.recordings.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['recordings', '/recordings', keyArgs] as const
}

export function useGetRecordings<
  TError = Exclude<Awaited<ReturnType<typeof client.recordings.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.recordings.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.recordings.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetRecordingsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.recordings.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.recordings.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetRecordings<
  TError = Exclude<Awaited<ReturnType<typeof client.recordings.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.recordings.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.recordings.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetRecordingsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.recordings.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.recordings.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetRecordingsIdKey(params: Parameters<typeof client.recordings>[0]) {
  return ['recordings', '/recordings/{id}', params] as const
}

export function useGetRecordingsId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.recordings>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.recordings>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.recordings>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.recordings>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetRecordingsIdKey(params) : customKey) : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.recordings>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.recordings(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetRecordingsId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.recordings>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.recordings>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.recordings>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.recordings>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetRecordingsIdKey(params) : customKey) : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.recordings>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.recordings(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetReportsBatchMdrReportsKey(
  options?: Parameters<typeof client.reports.batch_mdr_reports.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['reports', '/reports/batch_mdr_reports', keyArgs] as const
}

export function useGetReportsBatchMdrReports<
  TError = Exclude<Awaited<ReturnType<typeof client.reports.batch_mdr_reports.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.reports.batch_mdr_reports.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.reports.batch_mdr_reports.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetReportsBatchMdrReportsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<typeof client.reports.batch_mdr_reports.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.reports.batch_mdr_reports.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetReportsBatchMdrReports<
  TError = Exclude<Awaited<ReturnType<typeof client.reports.batch_mdr_reports.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.reports.batch_mdr_reports.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.reports.batch_mdr_reports.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetReportsBatchMdrReportsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<typeof client.reports.batch_mdr_reports.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.reports.batch_mdr_reports.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostReportsBatchMdrReportsKey() {
  return ['reports', '/reports/batch_mdr_reports', 'POST'] as const
}

export function usePostReportsBatchMdrReports<
  TError = Exclude<
    Awaited<ReturnType<typeof client.reports.batch_mdr_reports.post>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.reports.batch_mdr_reports.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.reports.batch_mdr_reports.post>[0]
      options?: Parameters<typeof client.reports.batch_mdr_reports.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostReportsBatchMdrReportsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.reports.batch_mdr_reports.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.reports.batch_mdr_reports.post>[0]
        options?: Parameters<typeof client.reports.batch_mdr_reports.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.reports.batch_mdr_reports.post>[0]
            options?: Parameters<typeof client.reports.batch_mdr_reports.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.reports.batch_mdr_reports.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetReportsBatchMdrReportsIdKey(
  params: Parameters<typeof client.reports.batch_mdr_reports>[0],
) {
  return ['reports', '/reports/batch_mdr_reports/{id}', params] as const
}

export function useGetReportsBatchMdrReportsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.reports.batch_mdr_reports>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.reports.batch_mdr_reports>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.reports.batch_mdr_reports>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.reports.batch_mdr_reports>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetReportsBatchMdrReportsIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.reports.batch_mdr_reports>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.reports.batch_mdr_reports(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetReportsBatchMdrReportsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.reports.batch_mdr_reports>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.reports.batch_mdr_reports>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.reports.batch_mdr_reports>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.reports.batch_mdr_reports>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetReportsBatchMdrReportsIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.reports.batch_mdr_reports>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.reports.batch_mdr_reports(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getDeleteReportsBatchMdrReportsIdKey() {
  return ['reports', '/reports/batch_mdr_reports/{id}', 'DELETE'] as const
}

export function useDeleteReportsBatchMdrReportsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.reports.batch_mdr_reports>['delete']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.reports.batch_mdr_reports>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.reports.batch_mdr_reports>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.reports.batch_mdr_reports>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.reports.batch_mdr_reports>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteReportsBatchMdrReportsIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.reports.batch_mdr_reports>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.reports.batch_mdr_reports>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.reports.batch_mdr_reports>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.reports.batch_mdr_reports>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.reports.batch_mdr_reports>['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client.reports
          .batch_mdr_reports(params)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetReportsCdrUsageReportsSyncKey(
  options: Parameters<typeof client.reports.cdr_usage_reports.sync.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['reports', '/reports/cdr_usage_reports/sync', keyArgs] as const
}

export function useGetReportsCdrUsageReportsSync<
  TError = Exclude<
    Awaited<ReturnType<typeof client.reports.cdr_usage_reports.sync.get>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.reports.cdr_usage_reports.sync.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.reports.cdr_usage_reports.sync.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetReportsCdrUsageReportsSyncKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<typeof client.reports.cdr_usage_reports.sync.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.reports.cdr_usage_reports.sync.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetReportsCdrUsageReportsSync<
  TError = Exclude<
    Awaited<ReturnType<typeof client.reports.cdr_usage_reports.sync.get>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.reports.cdr_usage_reports.sync.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.reports.cdr_usage_reports.sync.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetReportsCdrUsageReportsSyncKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<typeof client.reports.cdr_usage_reports.sync.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.reports.cdr_usage_reports.sync.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetReportsMdrUsageReportsKey(
  options?: Parameters<typeof client.reports.mdr_usage_reports.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['reports', '/reports/mdr_usage_reports', keyArgs] as const
}

export function useGetReportsMdrUsageReports<
  TError = Exclude<Awaited<ReturnType<typeof client.reports.mdr_usage_reports.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.reports.mdr_usage_reports.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.reports.mdr_usage_reports.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetReportsMdrUsageReportsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<typeof client.reports.mdr_usage_reports.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.reports.mdr_usage_reports.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetReportsMdrUsageReports<
  TError = Exclude<Awaited<ReturnType<typeof client.reports.mdr_usage_reports.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.reports.mdr_usage_reports.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.reports.mdr_usage_reports.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetReportsMdrUsageReportsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<typeof client.reports.mdr_usage_reports.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.reports.mdr_usage_reports.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostReportsMdrUsageReportsKey() {
  return ['reports', '/reports/mdr_usage_reports', 'POST'] as const
}

export function usePostReportsMdrUsageReports<
  TError = Exclude<
    Awaited<ReturnType<typeof client.reports.mdr_usage_reports.post>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.reports.mdr_usage_reports.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.reports.mdr_usage_reports.post>[0]
      options?: Parameters<typeof client.reports.mdr_usage_reports.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostReportsMdrUsageReportsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.reports.mdr_usage_reports.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.reports.mdr_usage_reports.post>[0]
        options?: Parameters<typeof client.reports.mdr_usage_reports.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.reports.mdr_usage_reports.post>[0]
            options?: Parameters<typeof client.reports.mdr_usage_reports.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.reports.mdr_usage_reports.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetReportsMdrUsageReportsSyncKey(
  options: Parameters<typeof client.reports.mdr_usage_reports.sync.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['reports', '/reports/mdr_usage_reports/sync', keyArgs] as const
}

export function useGetReportsMdrUsageReportsSync<
  TError = Exclude<
    Awaited<ReturnType<typeof client.reports.mdr_usage_reports.sync.get>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.reports.mdr_usage_reports.sync.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.reports.mdr_usage_reports.sync.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetReportsMdrUsageReportsSyncKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<typeof client.reports.mdr_usage_reports.sync.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.reports.mdr_usage_reports.sync.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetReportsMdrUsageReportsSync<
  TError = Exclude<
    Awaited<ReturnType<typeof client.reports.mdr_usage_reports.sync.get>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.reports.mdr_usage_reports.sync.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.reports.mdr_usage_reports.sync.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetReportsMdrUsageReportsSyncKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<typeof client.reports.mdr_usage_reports.sync.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.reports.mdr_usage_reports.sync.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetReportsMdrUsageReportsIdKey(
  params: Parameters<typeof client.reports.mdr_usage_reports>[0],
) {
  return ['reports', '/reports/mdr_usage_reports/{id}', params] as const
}

export function useGetReportsMdrUsageReportsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.reports.mdr_usage_reports>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.reports.mdr_usage_reports>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.reports.mdr_usage_reports>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.reports.mdr_usage_reports>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetReportsMdrUsageReportsIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.reports.mdr_usage_reports>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.reports.mdr_usage_reports(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetReportsMdrUsageReportsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.reports.mdr_usage_reports>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.reports.mdr_usage_reports>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.reports.mdr_usage_reports>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.reports.mdr_usage_reports>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetReportsMdrUsageReportsIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.reports.mdr_usage_reports>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.reports.mdr_usage_reports(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getDeleteReportsMdrUsageReportsIdKey() {
  return ['reports', '/reports/mdr_usage_reports/{id}', 'DELETE'] as const
}

export function useDeleteReportsMdrUsageReportsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.reports.mdr_usage_reports>['delete']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.reports.mdr_usage_reports>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.reports.mdr_usage_reports>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.reports.mdr_usage_reports>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.reports.mdr_usage_reports>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteReportsMdrUsageReportsIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.reports.mdr_usage_reports>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.reports.mdr_usage_reports>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.reports.mdr_usage_reports>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.reports.mdr_usage_reports>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.reports.mdr_usage_reports>['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client.reports
          .mdr_usage_reports(params)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetReportsMdrsKey(options?: Parameters<typeof client.reports.mdrs.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['reports', '/reports/mdrs', keyArgs] as const
}

export function useGetReportsMdrs<
  TError = Exclude<Awaited<ReturnType<typeof client.reports.mdrs.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.reports.mdrs.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.reports.mdrs.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetReportsMdrsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.reports.mdrs.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.reports.mdrs.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetReportsMdrs<
  TError = Exclude<Awaited<ReturnType<typeof client.reports.mdrs.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.reports.mdrs.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.reports.mdrs.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetReportsMdrsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.reports.mdrs.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.reports.mdrs.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetReportsWdrsKey(options?: Parameters<typeof client.reports.wdrs.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['reports', '/reports/wdrs', keyArgs] as const
}

export function useGetReportsWdrs<
  TError = Exclude<Awaited<ReturnType<typeof client.reports.wdrs.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.reports.wdrs.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.reports.wdrs.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetReportsWdrsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.reports.wdrs.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.reports.wdrs.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetReportsWdrs<
  TError = Exclude<Awaited<ReturnType<typeof client.reports.wdrs.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.reports.wdrs.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.reports.wdrs.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetReportsWdrsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.reports.wdrs.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.reports.wdrs.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetRequirementTypesKey(
  options?: Parameters<typeof client.requirement_types.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['requirement_types', '/requirement_types', keyArgs] as const
}

export function useGetRequirementTypes<
  TError = Exclude<Awaited<ReturnType<typeof client.requirement_types.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.requirement_types.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.requirement_types.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetRequirementTypesKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.requirement_types.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.requirement_types.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetRequirementTypes<
  TError = Exclude<Awaited<ReturnType<typeof client.requirement_types.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.requirement_types.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.requirement_types.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetRequirementTypesKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.requirement_types.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.requirement_types.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetRequirementTypesIdKey(
  params: Parameters<typeof client.requirement_types>[0],
) {
  return ['requirement_types', '/requirement_types/{id}', params] as const
}

export function useGetRequirementTypesId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.requirement_types>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.requirement_types>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.requirement_types>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.requirement_types>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetRequirementTypesIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.requirement_types>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.requirement_types(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetRequirementTypesId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.requirement_types>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.requirement_types>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.requirement_types>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.requirement_types>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetRequirementTypesIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.requirement_types>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.requirement_types(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetRequirementsKey(options?: Parameters<typeof client.requirements.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['requirements', '/requirements', keyArgs] as const
}

export function useGetRequirements<
  TError = Exclude<Awaited<ReturnType<typeof client.requirements.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.requirements.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.requirements.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetRequirementsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.requirements.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.requirements.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetRequirements<
  TError = Exclude<Awaited<ReturnType<typeof client.requirements.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.requirements.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.requirements.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetRequirementsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.requirements.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.requirements.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetRequirementsIdKey(params: Parameters<typeof client.requirements>[0]) {
  return ['requirements', '/requirements/{id}', params] as const
}

export function useGetRequirementsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.requirements>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.requirements>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.requirements>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.requirements>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetRequirementsIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.requirements>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.requirements(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetRequirementsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.requirements>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.requirements>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.requirements>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.requirements>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetRequirementsIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.requirements>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.requirements(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetRoomParticipantsKey(
  options?: Parameters<typeof client.room_participants.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['room_participants', '/room_participants', keyArgs] as const
}

export function useGetRoomParticipants<
  TError = Exclude<Awaited<ReturnType<typeof client.room_participants.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.room_participants.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.room_participants.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetRoomParticipantsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.room_participants.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.room_participants.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetRoomParticipants<
  TError = Exclude<Awaited<ReturnType<typeof client.room_participants.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.room_participants.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.room_participants.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetRoomParticipantsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.room_participants.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.room_participants.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetRoomParticipantsRoomParticipantIdKey(
  params: Parameters<typeof client.room_participants>[0],
) {
  return ['room_participants', '/room_participants/{room_participant_id}', params] as const
}

export function useGetRoomParticipantsRoomParticipantId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.room_participants>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.room_participants>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.room_participants>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.room_participants>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetRoomParticipantsRoomParticipantIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.room_participants>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.room_participants(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetRoomParticipantsRoomParticipantId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.room_participants>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.room_participants>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.room_participants>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.room_participants>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetRoomParticipantsRoomParticipantIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.room_participants>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.room_participants(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetRoomSessionsKey(options?: Parameters<typeof client.room_sessions.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['room_sessions', '/room_sessions', keyArgs] as const
}

export function useGetRoomSessions<
  TError = Exclude<Awaited<ReturnType<typeof client.room_sessions.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.room_sessions.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.room_sessions.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetRoomSessionsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.room_sessions.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.room_sessions.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetRoomSessions<
  TError = Exclude<Awaited<ReturnType<typeof client.room_sessions.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.room_sessions.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.room_sessions.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetRoomSessionsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.room_sessions.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.room_sessions.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetRoomSessionsRoomSessionIdKey(
  params: Parameters<typeof client.room_sessions>[0],
  options?: Parameters<ReturnType<typeof client.room_sessions>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['room_sessions', '/room_sessions/{room_session_id}', params, keyArgs] as const
}

export function useGetRoomSessionsRoomSessionId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.room_sessions>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.room_sessions>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.room_sessions>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.room_sessions>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetRoomSessionsRoomSessionIdKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.room_sessions>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.room_sessions(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetRoomSessionsRoomSessionId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.room_sessions>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.room_sessions>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.room_sessions>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.room_sessions>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetRoomSessionsRoomSessionIdKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.room_sessions>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.room_sessions(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetRoomSessionsRoomSessionIdParticipantsKey(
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

export function useGetRoomSessionsRoomSessionIdParticipants<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.room_sessions>['participants']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.room_sessions>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.room_sessions>['participants']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.room_sessions>['participants']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetRoomSessionsRoomSessionIdParticipantsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.room_sessions>['participants']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.room_sessions(params).participants.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetRoomSessionsRoomSessionIdParticipants<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.room_sessions>['participants']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.room_sessions>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.room_sessions>['participants']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.room_sessions>['participants']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetRoomSessionsRoomSessionIdParticipantsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.room_sessions>['participants']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.room_sessions(params).participants.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetRoomsKey(options?: Parameters<typeof client.rooms.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['rooms', '/rooms', keyArgs] as const
}

export function useGetRooms<
  TError = Exclude<Awaited<ReturnType<typeof client.rooms.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.rooms.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.rooms.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetRoomsKey(clientOptions) : customKey) : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.rooms.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.rooms.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetRooms<
  TError = Exclude<Awaited<ReturnType<typeof client.rooms.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.rooms.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.rooms.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetRoomsKey(clientOptions) : customKey) : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.rooms.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.rooms.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostRoomsKey() {
  return ['rooms', '/rooms', 'POST'] as const
}

export function usePostRooms<
  TError = Exclude<Awaited<ReturnType<typeof client.rooms.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.rooms.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.rooms.post>[0]
      options?: Parameters<typeof client.rooms.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostRoomsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.rooms.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.rooms.post>[0]
        options?: Parameters<typeof client.rooms.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.rooms.post>[0]
            options?: Parameters<typeof client.rooms.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.rooms.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetRoomsRoomIdKey(
  params: Parameters<typeof client.rooms>[0],
  options?: Parameters<ReturnType<typeof client.rooms>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['rooms', '/rooms/{room_id}', params, keyArgs] as const
}

export function useGetRoomsRoomId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.rooms>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.rooms>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<Awaited<ReturnType<ReturnType<typeof client.rooms>['get']>>, { error: null }>['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.rooms>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetRoomsRoomIdKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<ReturnType<typeof client.rooms>['get']>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.rooms(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetRoomsRoomId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.rooms>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.rooms>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<Awaited<ReturnType<ReturnType<typeof client.rooms>['get']>>, { error: null }>['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.rooms>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetRoomsRoomIdKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<ReturnType<typeof client.rooms>['get']>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.rooms(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getDeleteRoomsRoomIdKey() {
  return ['rooms', '/rooms/{room_id}', 'DELETE'] as const
}

export function useDeleteRoomsRoomId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.rooms>['delete']>>['error'], null>,
>(
  params: Parameters<typeof client.rooms>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.rooms>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.rooms>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.rooms>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteRoomsRoomIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.rooms>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.rooms>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.rooms>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.rooms>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.rooms>['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client.rooms(params).delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostRoomsRoomIdActionsGenerateJoinClientTokenKey() {
  return ['rooms', '/rooms/{room_id}/actions/generate_join_client_token', 'POST'] as const
}

export function usePostRoomsRoomIdActionsGenerateJoinClientToken<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.rooms>['actions']['generate_join_client_token']['post']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.rooms>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<typeof client.rooms>['actions']['generate_join_client_token']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<typeof client.rooms>['actions']['generate_join_client_token']['post']
        >[0]
        options?: Parameters<
          ReturnType<typeof client.rooms>['actions']['generate_join_client_token']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostRoomsRoomIdActionsGenerateJoinClientTokenKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<typeof client.rooms>['actions']['generate_join_client_token']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<typeof client.rooms>['actions']['generate_join_client_token']['post']
        >[0]
        options?: Parameters<
          ReturnType<typeof client.rooms>['actions']['generate_join_client_token']['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              ReturnType<typeof client.rooms>['actions']['generate_join_client_token']['post']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.rooms>['actions']['generate_join_client_token']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .rooms(params)
          .actions.generate_join_client_token.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostRoomsRoomIdActionsRefreshClientTokenKey() {
  return ['rooms', '/rooms/{room_id}/actions/refresh_client_token', 'POST'] as const
}

export function usePostRoomsRoomIdActionsRefreshClientToken<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.rooms>['actions']['refresh_client_token']['post']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.rooms>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.rooms>['actions']['refresh_client_token']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<typeof client.rooms>['actions']['refresh_client_token']['post']
        >[0]
        options?: Parameters<
          ReturnType<typeof client.rooms>['actions']['refresh_client_token']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostRoomsRoomIdActionsRefreshClientTokenKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.rooms>['actions']['refresh_client_token']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<typeof client.rooms>['actions']['refresh_client_token']['post']
        >[0]
        options?: Parameters<
          ReturnType<typeof client.rooms>['actions']['refresh_client_token']['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              ReturnType<typeof client.rooms>['actions']['refresh_client_token']['post']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.rooms>['actions']['refresh_client_token']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .rooms(params)
          .actions.refresh_client_token.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetRoomsRoomIdSessionsKey(
  params: Parameters<typeof client.rooms>[0],
  options?: Parameters<ReturnType<typeof client.rooms>['sessions']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['rooms', '/rooms/{room_id}/sessions', params, keyArgs] as const
}

export function useGetRoomsRoomIdSessions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.rooms>['sessions']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.rooms>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.rooms>['sessions']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.rooms>['sessions']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetRoomsRoomIdSessionsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.rooms>['sessions']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.rooms(params).sessions.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetRoomsRoomIdSessions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.rooms>['sessions']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.rooms>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.rooms>['sessions']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.rooms>['sessions']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetRoomsRoomIdSessionsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.rooms>['sessions']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.rooms(params).sessions.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetShortCodesKey(options?: Parameters<typeof client.short_codes.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['short_codes', '/short_codes', keyArgs] as const
}

export function useGetShortCodes<
  TError = Exclude<Awaited<ReturnType<typeof client.short_codes.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.short_codes.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.short_codes.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetShortCodesKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.short_codes.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.short_codes.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetShortCodes<
  TError = Exclude<Awaited<ReturnType<typeof client.short_codes.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.short_codes.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.short_codes.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetShortCodesKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.short_codes.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.short_codes.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetShortCodesIdKey(params: Parameters<typeof client.short_codes>[0]) {
  return ['short_codes', '/short_codes/{id}', params] as const
}

export function useGetShortCodesId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.short_codes>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.short_codes>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.short_codes>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.short_codes>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetShortCodesIdKey(params) : customKey) : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.short_codes>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.short_codes(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetShortCodesId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.short_codes>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.short_codes>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.short_codes>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.short_codes>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetShortCodesIdKey(params) : customKey) : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.short_codes>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.short_codes(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPatchShortCodesIdKey() {
  return ['short_codes', '/short_codes/{id}', 'PATCH'] as const
}

export function usePatchShortCodesId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.short_codes>['patch']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.short_codes>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.short_codes>['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.short_codes>['patch']>[0]
        options?: Parameters<ReturnType<typeof client.short_codes>['patch']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPatchShortCodesIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.short_codes>['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.short_codes>['patch']>[0]
        options?: Parameters<ReturnType<typeof client.short_codes>['patch']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.short_codes>['patch']>[0]
            options?: Parameters<ReturnType<typeof client.short_codes>['patch']>[1]
          }
        },
      ) => {
        const { data, error } = await client.short_codes(params).patch(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetSimCardGroupActionsKey(
  options?: Parameters<typeof client.sim_card_group_actions.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['sim_card_group_actions', '/sim_card_group_actions', keyArgs] as const
}

export function useGetSimCardGroupActions<
  TError = Exclude<Awaited<ReturnType<typeof client.sim_card_group_actions.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.sim_card_group_actions.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.sim_card_group_actions.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetSimCardGroupActionsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<typeof client.sim_card_group_actions.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.sim_card_group_actions.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetSimCardGroupActions<
  TError = Exclude<Awaited<ReturnType<typeof client.sim_card_group_actions.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.sim_card_group_actions.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.sim_card_group_actions.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetSimCardGroupActionsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<typeof client.sim_card_group_actions.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.sim_card_group_actions.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetSimCardGroupActionsIdKey(
  params: Parameters<typeof client.sim_card_group_actions>[0],
) {
  return ['sim_card_group_actions', '/sim_card_group_actions/{id}', params] as const
}

export function useGetSimCardGroupActionsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.sim_card_group_actions>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.sim_card_group_actions>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.sim_card_group_actions>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.sim_card_group_actions>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetSimCardGroupActionsIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.sim_card_group_actions>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.sim_card_group_actions(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetSimCardGroupActionsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.sim_card_group_actions>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.sim_card_group_actions>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.sim_card_group_actions>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.sim_card_group_actions>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetSimCardGroupActionsIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.sim_card_group_actions>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.sim_card_group_actions(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetSimCardGroupsKey(options?: Parameters<typeof client.sim_card_groups.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['sim_card_groups', '/sim_card_groups', keyArgs] as const
}

export function useGetSimCardGroups<
  TError = Exclude<Awaited<ReturnType<typeof client.sim_card_groups.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.sim_card_groups.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.sim_card_groups.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetSimCardGroupsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.sim_card_groups.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.sim_card_groups.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetSimCardGroups<
  TError = Exclude<Awaited<ReturnType<typeof client.sim_card_groups.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.sim_card_groups.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.sim_card_groups.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetSimCardGroupsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.sim_card_groups.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.sim_card_groups.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostSimCardGroupsKey() {
  return ['sim_card_groups', '/sim_card_groups', 'POST'] as const
}

export function usePostSimCardGroups<
  TError = Exclude<Awaited<ReturnType<typeof client.sim_card_groups.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.sim_card_groups.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.sim_card_groups.post>[0]
      options?: Parameters<typeof client.sim_card_groups.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostSimCardGroupsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.sim_card_groups.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.sim_card_groups.post>[0]
        options?: Parameters<typeof client.sim_card_groups.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.sim_card_groups.post>[0]
            options?: Parameters<typeof client.sim_card_groups.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.sim_card_groups.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetSimCardGroupsIdKey(params: Parameters<typeof client.sim_card_groups>[0]) {
  return ['sim_card_groups', '/sim_card_groups/{id}', params] as const
}

export function useGetSimCardGroupsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.sim_card_groups>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.sim_card_groups>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.sim_card_groups>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.sim_card_groups>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetSimCardGroupsIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.sim_card_groups>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.sim_card_groups(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetSimCardGroupsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.sim_card_groups>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.sim_card_groups>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.sim_card_groups>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.sim_card_groups>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetSimCardGroupsIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.sim_card_groups>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.sim_card_groups(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getDeleteSimCardGroupsIdKey() {
  return ['sim_card_groups', '/sim_card_groups/{id}', 'DELETE'] as const
}

export function useDeleteSimCardGroupsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.sim_card_groups>['delete']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.sim_card_groups>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.sim_card_groups>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.sim_card_groups>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.sim_card_groups>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteSimCardGroupsIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.sim_card_groups>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.sim_card_groups>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.sim_card_groups>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.sim_card_groups>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.sim_card_groups>['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client.sim_card_groups(params).delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPatchSimCardGroupsIdKey() {
  return ['sim_card_groups', '/sim_card_groups/{id}', 'PATCH'] as const
}

export function usePatchSimCardGroupsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.sim_card_groups>['patch']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.sim_card_groups>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.sim_card_groups>['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.sim_card_groups>['patch']>[0]
        options?: Parameters<ReturnType<typeof client.sim_card_groups>['patch']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPatchSimCardGroupsIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.sim_card_groups>['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.sim_card_groups>['patch']>[0]
        options?: Parameters<ReturnType<typeof client.sim_card_groups>['patch']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.sim_card_groups>['patch']>[0]
            options?: Parameters<ReturnType<typeof client.sim_card_groups>['patch']>[1]
          }
        },
      ) => {
        const { data, error } = await client.sim_card_groups(params).patch(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostSimCardGroupsIdActionsRemovePrivateWirelessGatewayKey() {
  return [
    'sim_card_groups',
    '/sim_card_groups/{id}/actions/remove_private_wireless_gateway',
    'POST',
  ] as const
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
>(
  params: Parameters<typeof client.sim_card_groups>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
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
      Key,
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
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostSimCardGroupsIdActionsRemovePrivateWirelessGatewayKey()
  return {
    swrKey,
    ...useSWRMutation<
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
      Key,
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
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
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
          }
        },
      ) => {
        const { data, error } = await client
          .sim_card_groups(params)
          .actions.remove_private_wireless_gateway.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostSimCardGroupsIdActionsSetPrivateWirelessGatewayKey() {
  return [
    'sim_card_groups',
    '/sim_card_groups/{id}/actions/set_private_wireless_gateway',
    'POST',
  ] as const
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
>(
  params: Parameters<typeof client.sim_card_groups>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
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
      Key,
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
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostSimCardGroupsIdActionsSetPrivateWirelessGatewayKey()
  return {
    swrKey,
    ...useSWRMutation<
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
      Key,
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
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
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
          }
        },
      ) => {
        const { data, error } = await client
          .sim_card_groups(params)
          .actions.set_private_wireless_gateway.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostSimCardOrderPreviewKey() {
  return ['sim_card_order_preview', '/sim_card_order_preview', 'POST'] as const
}

export function usePostSimCardOrderPreview<
  TError = Exclude<Awaited<ReturnType<typeof client.sim_card_order_preview.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.sim_card_order_preview.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.sim_card_order_preview.post>[0]
      options?: Parameters<typeof client.sim_card_order_preview.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostSimCardOrderPreviewKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.sim_card_order_preview.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.sim_card_order_preview.post>[0]
        options?: Parameters<typeof client.sim_card_order_preview.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.sim_card_order_preview.post>[0]
            options?: Parameters<typeof client.sim_card_order_preview.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.sim_card_order_preview.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetSimCardOrdersKey(options?: Parameters<typeof client.sim_card_orders.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['sim_card_orders', '/sim_card_orders', keyArgs] as const
}

export function useGetSimCardOrders<
  TError = Exclude<Awaited<ReturnType<typeof client.sim_card_orders.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.sim_card_orders.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.sim_card_orders.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetSimCardOrdersKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.sim_card_orders.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.sim_card_orders.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetSimCardOrders<
  TError = Exclude<Awaited<ReturnType<typeof client.sim_card_orders.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.sim_card_orders.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.sim_card_orders.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetSimCardOrdersKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.sim_card_orders.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.sim_card_orders.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostSimCardOrdersKey() {
  return ['sim_card_orders', '/sim_card_orders', 'POST'] as const
}

export function usePostSimCardOrders<
  TError = Exclude<Awaited<ReturnType<typeof client.sim_card_orders.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.sim_card_orders.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.sim_card_orders.post>[0]
      options?: Parameters<typeof client.sim_card_orders.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostSimCardOrdersKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.sim_card_orders.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.sim_card_orders.post>[0]
        options?: Parameters<typeof client.sim_card_orders.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.sim_card_orders.post>[0]
            options?: Parameters<typeof client.sim_card_orders.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.sim_card_orders.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetSimCardOrdersIdKey(params: Parameters<typeof client.sim_card_orders>[0]) {
  return ['sim_card_orders', '/sim_card_orders/{id}', params] as const
}

export function useGetSimCardOrdersId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.sim_card_orders>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.sim_card_orders>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.sim_card_orders>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.sim_card_orders>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetSimCardOrdersIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.sim_card_orders>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.sim_card_orders(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetSimCardOrdersId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.sim_card_orders>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.sim_card_orders>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.sim_card_orders>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.sim_card_orders>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetSimCardOrdersIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.sim_card_orders>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.sim_card_orders(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetSimCardsKey(options?: Parameters<typeof client.sim_cards.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['sim_cards', '/sim_cards', keyArgs] as const
}

export function useGetSimCards<
  TError = Exclude<Awaited<ReturnType<typeof client.sim_cards.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.sim_cards.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.sim_cards.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetSimCardsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.sim_cards.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.sim_cards.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetSimCards<
  TError = Exclude<Awaited<ReturnType<typeof client.sim_cards.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.sim_cards.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.sim_cards.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetSimCardsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.sim_cards.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.sim_cards.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostSimCardsActionsValidateRegistrationCodesKey() {
  return ['sim_cards', '/sim_cards/actions/validate_registration_codes', 'POST'] as const
}

export function usePostSimCardsActionsValidateRegistrationCodes<
  TError = Exclude<
    Awaited<ReturnType<typeof client.sim_cards.actions.validate_registration_codes.post>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.sim_cards.actions.validate_registration_codes.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.sim_cards.actions.validate_registration_codes.post>[0]
      options?: Parameters<typeof client.sim_cards.actions.validate_registration_codes.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostSimCardsActionsValidateRegistrationCodesKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.sim_cards.actions.validate_registration_codes.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.sim_cards.actions.validate_registration_codes.post>[0]
        options?: Parameters<typeof client.sim_cards.actions.validate_registration_codes.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.sim_cards.actions.validate_registration_codes.post>[0]
            options?: Parameters<
              typeof client.sim_cards.actions.validate_registration_codes.post
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.sim_cards.actions.validate_registration_codes.post(
          arg.body,
          arg.options,
        )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetSimCardsIdKey(
  params: Parameters<typeof client.sim_cards>[0],
  options?: Parameters<ReturnType<typeof client.sim_cards>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['sim_cards', '/sim_cards/{id}', params, keyArgs] as const
}

export function useGetSimCardsId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.sim_cards>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.sim_cards>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.sim_cards>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.sim_cards>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetSimCardsIdKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.sim_cards>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.sim_cards(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetSimCardsId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.sim_cards>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.sim_cards>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.sim_cards>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.sim_cards>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetSimCardsIdKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.sim_cards>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.sim_cards(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getDeleteSimCardsIdKey() {
  return ['sim_cards', '/sim_cards/{id}', 'DELETE'] as const
}

export function useDeleteSimCardsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.sim_cards>['delete']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.sim_cards>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.sim_cards>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.sim_cards>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.sim_cards>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteSimCardsIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.sim_cards>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.sim_cards>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.sim_cards>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.sim_cards>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.sim_cards>['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client.sim_cards(params).delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPatchSimCardsIdKey() {
  return ['sim_cards', '/sim_cards/{id}', 'PATCH'] as const
}

export function usePatchSimCardsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.sim_cards>['patch']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.sim_cards>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.sim_cards>['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.sim_cards>['patch']>[0]
        options?: Parameters<ReturnType<typeof client.sim_cards>['patch']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPatchSimCardsIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.sim_cards>['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.sim_cards>['patch']>[0]
        options?: Parameters<ReturnType<typeof client.sim_cards>['patch']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.sim_cards>['patch']>[0]
            options?: Parameters<ReturnType<typeof client.sim_cards>['patch']>[1]
          }
        },
      ) => {
        const { data, error } = await client.sim_cards(params).patch(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostSimCardsIdActionsDisableKey() {
  return ['sim_cards', '/sim_cards/{id}/actions/disable', 'POST'] as const
}

export function usePostSimCardsIdActionsDisable<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.sim_cards>['actions']['disable']['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.sim_cards>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.sim_cards>['actions']['disable']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.sim_cards>['actions']['disable']['post']>[0]
        options?: Parameters<ReturnType<typeof client.sim_cards>['actions']['disable']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostSimCardsIdActionsDisableKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.sim_cards>['actions']['disable']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.sim_cards>['actions']['disable']['post']>[0]
        options?: Parameters<ReturnType<typeof client.sim_cards>['actions']['disable']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.sim_cards>['actions']['disable']['post']>[0]
            options?: Parameters<
              ReturnType<typeof client.sim_cards>['actions']['disable']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .sim_cards(params)
          .actions.disable.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostSimCardsIdActionsEnableKey() {
  return ['sim_cards', '/sim_cards/{id}/actions/enable', 'POST'] as const
}

export function usePostSimCardsIdActionsEnable<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.sim_cards>['actions']['enable']['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.sim_cards>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.sim_cards>['actions']['enable']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.sim_cards>['actions']['enable']['post']>[0]
        options?: Parameters<ReturnType<typeof client.sim_cards>['actions']['enable']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostSimCardsIdActionsEnableKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.sim_cards>['actions']['enable']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.sim_cards>['actions']['enable']['post']>[0]
        options?: Parameters<ReturnType<typeof client.sim_cards>['actions']['enable']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.sim_cards>['actions']['enable']['post']>[0]
            options?: Parameters<
              ReturnType<typeof client.sim_cards>['actions']['enable']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .sim_cards(params)
          .actions.enable.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostSimCardsIdActionsSetStandbyKey() {
  return ['sim_cards', '/sim_cards/{id}/actions/set_standby', 'POST'] as const
}

export function usePostSimCardsIdActionsSetStandby<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.sim_cards>['actions']['set_standby']['post']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.sim_cards>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.sim_cards>['actions']['set_standby']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.sim_cards>['actions']['set_standby']['post']>[0]
        options?: Parameters<
          ReturnType<typeof client.sim_cards>['actions']['set_standby']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostSimCardsIdActionsSetStandbyKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.sim_cards>['actions']['set_standby']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.sim_cards>['actions']['set_standby']['post']>[0]
        options?: Parameters<
          ReturnType<typeof client.sim_cards>['actions']['set_standby']['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<
              ReturnType<typeof client.sim_cards>['actions']['set_standby']['post']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.sim_cards>['actions']['set_standby']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .sim_cards(params)
          .actions.set_standby.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetSimCardsSimCardIdNetworkPreferencesKey(
  params: Parameters<typeof client.sim_cards>[0],
  options?: Parameters<ReturnType<typeof client.sim_cards>['network_preferences']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['sim_cards', '/sim_cards/{sim_card_id}/network_preferences', params, keyArgs] as const
}

export function useGetSimCardsSimCardIdNetworkPreferences<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.sim_cards>['network_preferences']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.sim_cards>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.sim_cards>['network_preferences']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.sim_cards>['network_preferences']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetSimCardsSimCardIdNetworkPreferencesKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.sim_cards>['network_preferences']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .sim_cards(params)
          .network_preferences.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetSimCardsSimCardIdNetworkPreferences<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.sim_cards>['network_preferences']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.sim_cards>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.sim_cards>['network_preferences']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.sim_cards>['network_preferences']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetSimCardsSimCardIdNetworkPreferencesKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.sim_cards>['network_preferences']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .sim_cards(params)
          .network_preferences.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutSimCardsSimCardIdNetworkPreferencesKey() {
  return ['sim_cards', '/sim_cards/{sim_card_id}/network_preferences', 'PUT'] as const
}

export function usePutSimCardsSimCardIdNetworkPreferences<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.sim_cards>['network_preferences']['put']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.sim_cards>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.sim_cards>['network_preferences']['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.sim_cards>['network_preferences']['put']>[0]
        options?: Parameters<ReturnType<typeof client.sim_cards>['network_preferences']['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutSimCardsSimCardIdNetworkPreferencesKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.sim_cards>['network_preferences']['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.sim_cards>['network_preferences']['put']>[0]
        options?: Parameters<ReturnType<typeof client.sim_cards>['network_preferences']['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.sim_cards>['network_preferences']['put']>[0]
            options?: Parameters<
              ReturnType<typeof client.sim_cards>['network_preferences']['put']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .sim_cards(params)
          .network_preferences.put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteSimCardsSimCardIdNetworkPreferencesKey() {
  return ['sim_cards', '/sim_cards/{sim_card_id}/network_preferences', 'DELETE'] as const
}

export function useDeleteSimCardsSimCardIdNetworkPreferences<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.sim_cards>['network_preferences']['delete']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.sim_cards>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.sim_cards>['network_preferences']['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.sim_cards>['network_preferences']['delete']>[0]
        options?: Parameters<
          ReturnType<typeof client.sim_cards>['network_preferences']['delete']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteSimCardsSimCardIdNetworkPreferencesKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.sim_cards>['network_preferences']['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.sim_cards>['network_preferences']['delete']>[0]
        options?: Parameters<
          ReturnType<typeof client.sim_cards>['network_preferences']['delete']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<
              ReturnType<typeof client.sim_cards>['network_preferences']['delete']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.sim_cards>['network_preferences']['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .sim_cards(params)
          .network_preferences.delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetSimCardsSimCardIdPublicIpKey(params: Parameters<typeof client.sim_cards>[0]) {
  return ['sim_cards', '/sim_cards/{sim_card_id}/public_ip', params] as const
}

export function useGetSimCardsSimCardIdPublicIp<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.sim_cards>['public_ip']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.sim_cards>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.sim_cards>['public_ip']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.sim_cards>['public_ip']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetSimCardsSimCardIdPublicIpKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.sim_cards>['public_ip']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.sim_cards(params).public_ip.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetSimCardsSimCardIdPublicIp<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.sim_cards>['public_ip']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.sim_cards>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.sim_cards>['public_ip']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.sim_cards>['public_ip']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetSimCardsSimCardIdPublicIpKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.sim_cards>['public_ip']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.sim_cards(params).public_ip.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostSimCardsSimCardIdPublicIpKey() {
  return ['sim_cards', '/sim_cards/{sim_card_id}/public_ip', 'POST'] as const
}

export function usePostSimCardsSimCardIdPublicIp<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.sim_cards>['public_ip']['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.sim_cards>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.sim_cards>['public_ip']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.sim_cards>['public_ip']['post']>[0]
        options?: Parameters<ReturnType<typeof client.sim_cards>['public_ip']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostSimCardsSimCardIdPublicIpKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.sim_cards>['public_ip']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.sim_cards>['public_ip']['post']>[0]
        options?: Parameters<ReturnType<typeof client.sim_cards>['public_ip']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.sim_cards>['public_ip']['post']>[0]
            options?: Parameters<ReturnType<typeof client.sim_cards>['public_ip']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.sim_cards(params).public_ip.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteSimCardsSimCardIdPublicIpKey() {
  return ['sim_cards', '/sim_cards/{sim_card_id}/public_ip', 'DELETE'] as const
}

export function useDeleteSimCardsSimCardIdPublicIp<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.sim_cards>['public_ip']['delete']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.sim_cards>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.sim_cards>['public_ip']['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.sim_cards>['public_ip']['delete']>[0]
        options?: Parameters<ReturnType<typeof client.sim_cards>['public_ip']['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteSimCardsSimCardIdPublicIpKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.sim_cards>['public_ip']['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.sim_cards>['public_ip']['delete']>[0]
        options?: Parameters<ReturnType<typeof client.sim_cards>['public_ip']['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.sim_cards>['public_ip']['delete']>[0]
            options?: Parameters<ReturnType<typeof client.sim_cards>['public_ip']['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client
          .sim_cards(params)
          .public_ip.delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetSimCardsSimCardIdWirelessConnectivityLogsKey(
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

export function useGetSimCardsSimCardIdWirelessConnectivityLogs<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.sim_cards>['wireless_connectivity_logs']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.sim_cards>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.sim_cards>['wireless_connectivity_logs']['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<typeof client.sim_cards>['wireless_connectivity_logs']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetSimCardsSimCardIdWirelessConnectivityLogsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.sim_cards>['wireless_connectivity_logs']['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .sim_cards(params)
          .wireless_connectivity_logs.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetSimCardsSimCardIdWirelessConnectivityLogs<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.sim_cards>['wireless_connectivity_logs']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.sim_cards>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.sim_cards>['wireless_connectivity_logs']['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<typeof client.sim_cards>['wireless_connectivity_logs']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetSimCardsSimCardIdWirelessConnectivityLogsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.sim_cards>['wireless_connectivity_logs']['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .sim_cards(params)
          .wireless_connectivity_logs.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetSubNumberOrdersKey(
  options?: Parameters<typeof client.sub_number_orders.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['sub_number_orders', '/sub_number_orders', keyArgs] as const
}

export function useGetSubNumberOrders<
  TError = Exclude<Awaited<ReturnType<typeof client.sub_number_orders.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.sub_number_orders.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.sub_number_orders.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetSubNumberOrdersKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.sub_number_orders.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.sub_number_orders.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetSubNumberOrders<
  TError = Exclude<Awaited<ReturnType<typeof client.sub_number_orders.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.sub_number_orders.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.sub_number_orders.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetSubNumberOrdersKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.sub_number_orders.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.sub_number_orders.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetSubNumberOrdersSubNumberOrderIdKey(
  params: Parameters<typeof client.sub_number_orders>[0],
  options?: Parameters<ReturnType<typeof client.sub_number_orders>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['sub_number_orders', '/sub_number_orders/{sub_number_order_id}', params, keyArgs] as const
}

export function useGetSubNumberOrdersSubNumberOrderId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.sub_number_orders>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.sub_number_orders>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.sub_number_orders>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.sub_number_orders>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetSubNumberOrdersSubNumberOrderIdKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.sub_number_orders>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.sub_number_orders(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetSubNumberOrdersSubNumberOrderId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.sub_number_orders>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.sub_number_orders>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.sub_number_orders>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.sub_number_orders>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetSubNumberOrdersSubNumberOrderIdKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.sub_number_orders>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.sub_number_orders(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPatchSubNumberOrdersSubNumberOrderIdKey() {
  return ['sub_number_orders', '/sub_number_orders/{sub_number_order_id}', 'PATCH'] as const
}

export function usePatchSubNumberOrdersSubNumberOrderId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.sub_number_orders>['patch']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.sub_number_orders>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.sub_number_orders>['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.sub_number_orders>['patch']>[0]
        options?: Parameters<ReturnType<typeof client.sub_number_orders>['patch']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPatchSubNumberOrdersSubNumberOrderIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.sub_number_orders>['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.sub_number_orders>['patch']>[0]
        options?: Parameters<ReturnType<typeof client.sub_number_orders>['patch']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.sub_number_orders>['patch']>[0]
            options?: Parameters<ReturnType<typeof client.sub_number_orders>['patch']>[1]
          }
        },
      ) => {
        const { data, error } = await client.sub_number_orders(params).patch(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetTelephonyCredentialsKey(
  options?: Parameters<typeof client.telephony_credentials.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['telephony_credentials', '/telephony_credentials', keyArgs] as const
}

export function useGetTelephonyCredentials<
  TError = Exclude<Awaited<ReturnType<typeof client.telephony_credentials.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.telephony_credentials.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.telephony_credentials.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetTelephonyCredentialsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<typeof client.telephony_credentials.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.telephony_credentials.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetTelephonyCredentials<
  TError = Exclude<Awaited<ReturnType<typeof client.telephony_credentials.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.telephony_credentials.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.telephony_credentials.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetTelephonyCredentialsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<typeof client.telephony_credentials.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.telephony_credentials.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostTelephonyCredentialsKey() {
  return ['telephony_credentials', '/telephony_credentials', 'POST'] as const
}

export function usePostTelephonyCredentials<
  TError = Exclude<Awaited<ReturnType<typeof client.telephony_credentials.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.telephony_credentials.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.telephony_credentials.post>[0]
      options?: Parameters<typeof client.telephony_credentials.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostTelephonyCredentialsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.telephony_credentials.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.telephony_credentials.post>[0]
        options?: Parameters<typeof client.telephony_credentials.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.telephony_credentials.post>[0]
            options?: Parameters<typeof client.telephony_credentials.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.telephony_credentials.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetTelephonyCredentialsTagsKey(
  options?: Parameters<typeof client.telephony_credentials.tags.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['telephony_credentials', '/telephony_credentials/tags', keyArgs] as const
}

export function useGetTelephonyCredentialsTags<
  TError = Exclude<
    Awaited<ReturnType<typeof client.telephony_credentials.tags.get>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.telephony_credentials.tags.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.telephony_credentials.tags.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetTelephonyCredentialsTagsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<typeof client.telephony_credentials.tags.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.telephony_credentials.tags.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetTelephonyCredentialsTags<
  TError = Exclude<
    Awaited<ReturnType<typeof client.telephony_credentials.tags.get>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.telephony_credentials.tags.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.telephony_credentials.tags.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetTelephonyCredentialsTagsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<typeof client.telephony_credentials.tags.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.telephony_credentials.tags.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetTelephonyCredentialsIdKey(
  params: Parameters<typeof client.telephony_credentials>[0],
) {
  return ['telephony_credentials', '/telephony_credentials/{id}', params] as const
}

export function useGetTelephonyCredentialsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.telephony_credentials>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.telephony_credentials>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.telephony_credentials>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.telephony_credentials>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetTelephonyCredentialsIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.telephony_credentials>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.telephony_credentials(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetTelephonyCredentialsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.telephony_credentials>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.telephony_credentials>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.telephony_credentials>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.telephony_credentials>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetTelephonyCredentialsIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.telephony_credentials>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.telephony_credentials(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getDeleteTelephonyCredentialsIdKey() {
  return ['telephony_credentials', '/telephony_credentials/{id}', 'DELETE'] as const
}

export function useDeleteTelephonyCredentialsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.telephony_credentials>['delete']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.telephony_credentials>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.telephony_credentials>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.telephony_credentials>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.telephony_credentials>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteTelephonyCredentialsIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.telephony_credentials>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.telephony_credentials>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.telephony_credentials>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.telephony_credentials>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.telephony_credentials>['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client
          .telephony_credentials(params)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPatchTelephonyCredentialsIdKey() {
  return ['telephony_credentials', '/telephony_credentials/{id}', 'PATCH'] as const
}

export function usePatchTelephonyCredentialsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.telephony_credentials>['patch']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.telephony_credentials>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.telephony_credentials>['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.telephony_credentials>['patch']>[0]
        options?: Parameters<ReturnType<typeof client.telephony_credentials>['patch']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPatchTelephonyCredentialsIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.telephony_credentials>['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.telephony_credentials>['patch']>[0]
        options?: Parameters<ReturnType<typeof client.telephony_credentials>['patch']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.telephony_credentials>['patch']>[0]
            options?: Parameters<ReturnType<typeof client.telephony_credentials>['patch']>[1]
          }
        },
      ) => {
        const { data, error } = await client
          .telephony_credentials(params)
          .patch(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostTelephonyCredentialsIdActionsActionKey() {
  return ['telephony_credentials', '/telephony_credentials/{id}/actions/{action}', 'POST'] as const
}

export function usePostTelephonyCredentialsIdActionsAction<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.telephony_credentials>['actions']>['post']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.telephony_credentials>[0],
  params2: Parameters<ReturnType<typeof client.telephony_credentials>['actions']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.telephony_credentials>['actions']>['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<ReturnType<typeof client.telephony_credentials>['actions']>['post']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.telephony_credentials>['actions']>['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostTelephonyCredentialsIdActionsActionKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.telephony_credentials>['actions']>['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<ReturnType<typeof client.telephony_credentials>['actions']>['post']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.telephony_credentials>['actions']>['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<
              ReturnType<ReturnType<typeof client.telephony_credentials>['actions']>['post']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.telephony_credentials>['actions']>['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .telephony_credentials(params)
          .actions(params2)
          .post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostTelephonyCredentialsIdTokenKey() {
  return ['telephony_credentials', '/telephony_credentials/{id}/token', 'POST'] as const
}

export function usePostTelephonyCredentialsIdToken<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.telephony_credentials>['token']['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.telephony_credentials>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.telephony_credentials>['token']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.telephony_credentials>['token']['post']>[0]
        options?: Parameters<ReturnType<typeof client.telephony_credentials>['token']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostTelephonyCredentialsIdTokenKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.telephony_credentials>['token']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.telephony_credentials>['token']['post']>[0]
        options?: Parameters<ReturnType<typeof client.telephony_credentials>['token']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.telephony_credentials>['token']['post']>[0]
            options?: Parameters<
              ReturnType<typeof client.telephony_credentials>['token']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .telephony_credentials(params)
          .token.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetTexmlApplicationsKey(
  options?: Parameters<typeof client.texml_applications.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['texml_applications', '/texml_applications', keyArgs] as const
}

export function useGetTexmlApplications<
  TError = Exclude<Awaited<ReturnType<typeof client.texml_applications.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.texml_applications.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.texml_applications.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetTexmlApplicationsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.texml_applications.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.texml_applications.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetTexmlApplications<
  TError = Exclude<Awaited<ReturnType<typeof client.texml_applications.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.texml_applications.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.texml_applications.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetTexmlApplicationsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.texml_applications.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.texml_applications.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostTexmlApplicationsKey() {
  return ['texml_applications', '/texml_applications', 'POST'] as const
}

export function usePostTexmlApplications<
  TError = Exclude<Awaited<ReturnType<typeof client.texml_applications.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.texml_applications.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.texml_applications.post>[0]
      options?: Parameters<typeof client.texml_applications.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostTexmlApplicationsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.texml_applications.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.texml_applications.post>[0]
        options?: Parameters<typeof client.texml_applications.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.texml_applications.post>[0]
            options?: Parameters<typeof client.texml_applications.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.texml_applications.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetTexmlApplicationsIdKey(
  params: Parameters<typeof client.texml_applications>[0],
) {
  return ['texml_applications', '/texml_applications/{id}', params] as const
}

export function useGetTexmlApplicationsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.texml_applications>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.texml_applications>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.texml_applications>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.texml_applications>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetTexmlApplicationsIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.texml_applications>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.texml_applications(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetTexmlApplicationsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.texml_applications>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.texml_applications>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.texml_applications>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.texml_applications>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetTexmlApplicationsIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.texml_applications>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.texml_applications(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getDeleteTexmlApplicationsIdKey() {
  return ['texml_applications', '/texml_applications/{id}', 'DELETE'] as const
}

export function useDeleteTexmlApplicationsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.texml_applications>['delete']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.texml_applications>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.texml_applications>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.texml_applications>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.texml_applications>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteTexmlApplicationsIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.texml_applications>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.texml_applications>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.texml_applications>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.texml_applications>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.texml_applications>['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client
          .texml_applications(params)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPatchTexmlApplicationsIdKey() {
  return ['texml_applications', '/texml_applications/{id}', 'PATCH'] as const
}

export function usePatchTexmlApplicationsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.texml_applications>['patch']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.texml_applications>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.texml_applications>['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.texml_applications>['patch']>[0]
        options?: Parameters<ReturnType<typeof client.texml_applications>['patch']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPatchTexmlApplicationsIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.texml_applications>['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.texml_applications>['patch']>[0]
        options?: Parameters<ReturnType<typeof client.texml_applications>['patch']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.texml_applications>['patch']>[0]
            options?: Parameters<ReturnType<typeof client.texml_applications>['patch']>[1]
          }
        },
      ) => {
        const { data, error } = await client.texml_applications(params).patch(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetVerificationsByPhoneNumberPhoneNumberKey(
  params: Parameters<typeof client.verifications.by_phone_number>[0],
) {
  return ['verifications', '/verifications/by_phone_number/{phone_number}', params] as const
}

export function useGetVerificationsByPhoneNumberPhoneNumber<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.verifications.by_phone_number>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.verifications.by_phone_number>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.verifications.by_phone_number>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.verifications.by_phone_number>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetVerificationsByPhoneNumberPhoneNumberKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.verifications.by_phone_number>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.verifications
          .by_phone_number(params)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetVerificationsByPhoneNumberPhoneNumber<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.verifications.by_phone_number>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.verifications.by_phone_number>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.verifications.by_phone_number>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.verifications.by_phone_number>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetVerificationsByPhoneNumberPhoneNumberKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.verifications.by_phone_number>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.verifications
          .by_phone_number(params)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostVerificationsByPhoneNumberPhoneNumberActionsVerifyKey() {
  return [
    'verifications',
    '/verifications/by_phone_number/{phone_number}/actions/verify',
    'POST',
  ] as const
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
>(
  params: Parameters<typeof client.verifications.by_phone_number>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<typeof client.verifications.by_phone_number>['actions']['verify']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<typeof client.verifications.by_phone_number>['actions']['verify']['post']
        >[0]
        options?: Parameters<
          ReturnType<typeof client.verifications.by_phone_number>['actions']['verify']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostVerificationsByPhoneNumberPhoneNumberActionsVerifyKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<typeof client.verifications.by_phone_number>['actions']['verify']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<typeof client.verifications.by_phone_number>['actions']['verify']['post']
        >[0]
        options?: Parameters<
          ReturnType<typeof client.verifications.by_phone_number>['actions']['verify']['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              ReturnType<typeof client.verifications.by_phone_number>['actions']['verify']['post']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.verifications.by_phone_number>['actions']['verify']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.verifications
          .by_phone_number(params)
          .actions.verify.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostVerificationsCallKey() {
  return ['verifications', '/verifications/call', 'POST'] as const
}

export function usePostVerificationsCall<
  TError = Exclude<Awaited<ReturnType<typeof client.verifications.call.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.verifications.call.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.verifications.call.post>[0]
      options?: Parameters<typeof client.verifications.call.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostVerificationsCallKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.verifications.call.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.verifications.call.post>[0]
        options?: Parameters<typeof client.verifications.call.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.verifications.call.post>[0]
            options?: Parameters<typeof client.verifications.call.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.verifications.call.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostVerificationsFlashcallKey() {
  return ['verifications', '/verifications/flashcall', 'POST'] as const
}

export function usePostVerificationsFlashcall<
  TError = Exclude<Awaited<ReturnType<typeof client.verifications.flashcall.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.verifications.flashcall.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.verifications.flashcall.post>[0]
      options?: Parameters<typeof client.verifications.flashcall.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostVerificationsFlashcallKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.verifications.flashcall.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.verifications.flashcall.post>[0]
        options?: Parameters<typeof client.verifications.flashcall.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.verifications.flashcall.post>[0]
            options?: Parameters<typeof client.verifications.flashcall.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.verifications.flashcall.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostVerificationsPsd2Key() {
  return ['verifications', '/verifications/psd2', 'POST'] as const
}

export function usePostVerificationsPsd2<
  TError = Exclude<Awaited<ReturnType<typeof client.verifications.psd2.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.verifications.psd2.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.verifications.psd2.post>[0]
      options?: Parameters<typeof client.verifications.psd2.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostVerificationsPsd2Key()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.verifications.psd2.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.verifications.psd2.post>[0]
        options?: Parameters<typeof client.verifications.psd2.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.verifications.psd2.post>[0]
            options?: Parameters<typeof client.verifications.psd2.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.verifications.psd2.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostVerificationsSmsKey() {
  return ['verifications', '/verifications/sms', 'POST'] as const
}

export function usePostVerificationsSms<
  TError = Exclude<Awaited<ReturnType<typeof client.verifications.sms.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.verifications.sms.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.verifications.sms.post>[0]
      options?: Parameters<typeof client.verifications.sms.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostVerificationsSmsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.verifications.sms.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.verifications.sms.post>[0]
        options?: Parameters<typeof client.verifications.sms.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.verifications.sms.post>[0]
            options?: Parameters<typeof client.verifications.sms.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.verifications.sms.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostVerificationsWhatsappKey() {
  return ['verifications', '/verifications/whatsapp', 'POST'] as const
}

export function usePostVerificationsWhatsapp<
  TError = Exclude<Awaited<ReturnType<typeof client.verifications.whatsapp.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.verifications.whatsapp.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.verifications.whatsapp.post>[0]
      options?: Parameters<typeof client.verifications.whatsapp.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostVerificationsWhatsappKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.verifications.whatsapp.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.verifications.whatsapp.post>[0]
        options?: Parameters<typeof client.verifications.whatsapp.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.verifications.whatsapp.post>[0]
            options?: Parameters<typeof client.verifications.whatsapp.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.verifications.whatsapp.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetVerificationsVerificationIdKey(
  params: Parameters<typeof client.verifications>[0],
) {
  return ['verifications', '/verifications/{verification_id}', params] as const
}

export function useGetVerificationsVerificationId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.verifications>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.verifications>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.verifications>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.verifications>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetVerificationsVerificationIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.verifications>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.verifications(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetVerificationsVerificationId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.verifications>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.verifications>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.verifications>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.verifications>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetVerificationsVerificationIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.verifications>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.verifications(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetVerifyProfilesKey(
  options?: Parameters<typeof client.verify_profiles.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['verify_profiles', '/verify_profiles', keyArgs] as const
}

export function useGetVerifyProfiles<
  TError = Exclude<Awaited<ReturnType<typeof client.verify_profiles.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.verify_profiles.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.verify_profiles.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetVerifyProfilesKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.verify_profiles.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.verify_profiles.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetVerifyProfiles<
  TError = Exclude<Awaited<ReturnType<typeof client.verify_profiles.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.verify_profiles.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.verify_profiles.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetVerifyProfilesKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.verify_profiles.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.verify_profiles.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostVerifyProfilesKey() {
  return ['verify_profiles', '/verify_profiles', 'POST'] as const
}

export function usePostVerifyProfiles<
  TError = Exclude<Awaited<ReturnType<typeof client.verify_profiles.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.verify_profiles.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.verify_profiles.post>[0]
      options?: Parameters<typeof client.verify_profiles.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostVerifyProfilesKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.verify_profiles.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.verify_profiles.post>[0]
        options?: Parameters<typeof client.verify_profiles.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.verify_profiles.post>[0]
            options?: Parameters<typeof client.verify_profiles.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.verify_profiles.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetVerifyProfilesVerifyProfileIdKey(
  params: Parameters<typeof client.verify_profiles>[0],
) {
  return ['verify_profiles', '/verify_profiles/{verify_profile_id}', params] as const
}

export function useGetVerifyProfilesVerifyProfileId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.verify_profiles>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.verify_profiles>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.verify_profiles>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.verify_profiles>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetVerifyProfilesVerifyProfileIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.verify_profiles>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.verify_profiles(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetVerifyProfilesVerifyProfileId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.verify_profiles>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.verify_profiles>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.verify_profiles>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.verify_profiles>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetVerifyProfilesVerifyProfileIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.verify_profiles>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.verify_profiles(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getDeleteVerifyProfilesVerifyProfileIdKey() {
  return ['verify_profiles', '/verify_profiles/{verify_profile_id}', 'DELETE'] as const
}

export function useDeleteVerifyProfilesVerifyProfileId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.verify_profiles>['delete']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.verify_profiles>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.verify_profiles>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.verify_profiles>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.verify_profiles>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteVerifyProfilesVerifyProfileIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.verify_profiles>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.verify_profiles>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.verify_profiles>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.verify_profiles>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.verify_profiles>['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client.verify_profiles(params).delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPatchVerifyProfilesVerifyProfileIdKey() {
  return ['verify_profiles', '/verify_profiles/{verify_profile_id}', 'PATCH'] as const
}

export function usePatchVerifyProfilesVerifyProfileId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.verify_profiles>['patch']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.verify_profiles>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.verify_profiles>['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.verify_profiles>['patch']>[0]
        options?: Parameters<ReturnType<typeof client.verify_profiles>['patch']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPatchVerifyProfilesVerifyProfileIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.verify_profiles>['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.verify_profiles>['patch']>[0]
        options?: Parameters<ReturnType<typeof client.verify_profiles>['patch']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.verify_profiles>['patch']>[0]
            options?: Parameters<ReturnType<typeof client.verify_profiles>['patch']>[1]
          }
        },
      ) => {
        const { data, error } = await client.verify_profiles(params).patch(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetWebhookDeliveriesKey(
  options?: Parameters<typeof client.webhook_deliveries.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['webhook_deliveries', '/webhook_deliveries', keyArgs] as const
}

export function useGetWebhookDeliveries<
  TError = Exclude<Awaited<ReturnType<typeof client.webhook_deliveries.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.webhook_deliveries.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.webhook_deliveries.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetWebhookDeliveriesKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.webhook_deliveries.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.webhook_deliveries.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetWebhookDeliveries<
  TError = Exclude<Awaited<ReturnType<typeof client.webhook_deliveries.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.webhook_deliveries.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.webhook_deliveries.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetWebhookDeliveriesKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.webhook_deliveries.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.webhook_deliveries.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetWebhookDeliveriesIdKey(
  params: Parameters<typeof client.webhook_deliveries>[0],
) {
  return ['webhook_deliveries', '/webhook_deliveries/{id}', params] as const
}

export function useGetWebhookDeliveriesId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.webhook_deliveries>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.webhook_deliveries>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.webhook_deliveries>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.webhook_deliveries>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetWebhookDeliveriesIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.webhook_deliveries>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.webhook_deliveries(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetWebhookDeliveriesId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.webhook_deliveries>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.webhook_deliveries>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.webhook_deliveries>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.webhook_deliveries>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetWebhookDeliveriesIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.webhook_deliveries>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.webhook_deliveries(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostWhatsappContactsKey() {
  return ['whatsapp_contacts', '/whatsapp_contacts', 'POST'] as const
}

export function usePostWhatsappContacts<
  TError = Exclude<Awaited<ReturnType<typeof client.whatsapp_contacts.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.whatsapp_contacts.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.whatsapp_contacts.post>[0]
      options?: Parameters<typeof client.whatsapp_contacts.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostWhatsappContactsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.whatsapp_contacts.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.whatsapp_contacts.post>[0]
        options?: Parameters<typeof client.whatsapp_contacts.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.whatsapp_contacts.post>[0]
            options?: Parameters<typeof client.whatsapp_contacts.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.whatsapp_contacts.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetWhatsappDetailRecordReportsKey(
  options?: Parameters<typeof client.whatsapp_detail_record_reports.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['whatsapp_detail_record_reports', '/whatsapp_detail_record_reports', keyArgs] as const
}

export function useGetWhatsappDetailRecordReports<
  TError = Exclude<
    Awaited<ReturnType<typeof client.whatsapp_detail_record_reports.get>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.whatsapp_detail_record_reports.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.whatsapp_detail_record_reports.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetWhatsappDetailRecordReportsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<typeof client.whatsapp_detail_record_reports.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.whatsapp_detail_record_reports.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetWhatsappDetailRecordReports<
  TError = Exclude<
    Awaited<ReturnType<typeof client.whatsapp_detail_record_reports.get>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.whatsapp_detail_record_reports.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.whatsapp_detail_record_reports.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetWhatsappDetailRecordReportsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<typeof client.whatsapp_detail_record_reports.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.whatsapp_detail_record_reports.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostWhatsappDetailRecordReportsKey() {
  return ['whatsapp_detail_record_reports', '/whatsapp_detail_record_reports', 'POST'] as const
}

export function usePostWhatsappDetailRecordReports<
  TError = Exclude<
    Awaited<ReturnType<typeof client.whatsapp_detail_record_reports.post>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.whatsapp_detail_record_reports.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.whatsapp_detail_record_reports.post>[0]
      options?: Parameters<typeof client.whatsapp_detail_record_reports.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostWhatsappDetailRecordReportsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.whatsapp_detail_record_reports.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.whatsapp_detail_record_reports.post>[0]
        options?: Parameters<typeof client.whatsapp_detail_record_reports.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.whatsapp_detail_record_reports.post>[0]
            options?: Parameters<typeof client.whatsapp_detail_record_reports.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.whatsapp_detail_record_reports.post(
          arg.body,
          arg.options,
        )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetWhatsappDetailRecordReportsIdKey(
  params: Parameters<typeof client.whatsapp_detail_record_reports>[0],
) {
  return ['whatsapp_detail_record_reports', '/whatsapp_detail_record_reports/{id}', params] as const
}

export function useGetWhatsappDetailRecordReportsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.whatsapp_detail_record_reports>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.whatsapp_detail_record_reports>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.whatsapp_detail_record_reports>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.whatsapp_detail_record_reports>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetWhatsappDetailRecordReportsIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.whatsapp_detail_record_reports>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .whatsapp_detail_record_reports(params)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetWhatsappDetailRecordReportsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.whatsapp_detail_record_reports>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.whatsapp_detail_record_reports>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.whatsapp_detail_record_reports>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.whatsapp_detail_record_reports>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetWhatsappDetailRecordReportsIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.whatsapp_detail_record_reports>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .whatsapp_detail_record_reports(params)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getDeleteWhatsappDetailRecordReportsIdKey() {
  return [
    'whatsapp_detail_record_reports',
    '/whatsapp_detail_record_reports/{id}',
    'DELETE',
  ] as const
}

export function useDeleteWhatsappDetailRecordReportsId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.whatsapp_detail_record_reports>['delete']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.whatsapp_detail_record_reports>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.whatsapp_detail_record_reports>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.whatsapp_detail_record_reports>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.whatsapp_detail_record_reports>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteWhatsappDetailRecordReportsIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.whatsapp_detail_record_reports>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.whatsapp_detail_record_reports>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.whatsapp_detail_record_reports>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.whatsapp_detail_record_reports>['delete']>[0]
            options?: Parameters<
              ReturnType<typeof client.whatsapp_detail_record_reports>['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .whatsapp_detail_record_reports(params)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostWhatsappMediaKey() {
  return ['whatsapp_media', '/whatsapp_media', 'POST'] as const
}

export function usePostWhatsappMedia<
  TError = Exclude<Awaited<ReturnType<typeof client.whatsapp_media.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.whatsapp_media.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.whatsapp_media.post>[0]
      options?: Parameters<typeof client.whatsapp_media.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostWhatsappMediaKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.whatsapp_media.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.whatsapp_media.post>[0]
        options?: Parameters<typeof client.whatsapp_media.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.whatsapp_media.post>[0]
            options?: Parameters<typeof client.whatsapp_media.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.whatsapp_media.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetWhatsappMediaWhatsappUserIdMediaIdKey(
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

export function useGetWhatsappMediaWhatsappUserIdMediaId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.whatsapp_media>>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.whatsapp_media>[0],
  params2: Parameters<ReturnType<typeof client.whatsapp_media>>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.whatsapp_media>>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<ReturnType<typeof client.whatsapp_media>>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetWhatsappMediaWhatsappUserIdMediaIdKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.whatsapp_media>>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.whatsapp_media(params)(params2).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetWhatsappMediaWhatsappUserIdMediaId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.whatsapp_media>>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.whatsapp_media>[0],
  params2: Parameters<ReturnType<typeof client.whatsapp_media>>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.whatsapp_media>>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<ReturnType<typeof client.whatsapp_media>>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetWhatsappMediaWhatsappUserIdMediaIdKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.whatsapp_media>>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.whatsapp_media(params)(params2).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getDeleteWhatsappMediaWhatsappUserIdMediaIdKey() {
  return ['whatsapp_media', '/whatsapp_media/{whatsapp_user_id}/{media_id}', 'DELETE'] as const
}

export function useDeleteWhatsappMediaWhatsappUserIdMediaId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.whatsapp_media>>['delete']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.whatsapp_media>[0],
  params2: Parameters<ReturnType<typeof client.whatsapp_media>>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.whatsapp_media>>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<ReturnType<typeof client.whatsapp_media>>['delete']>[0]
        options?: Parameters<ReturnType<ReturnType<typeof client.whatsapp_media>>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteWhatsappMediaWhatsappUserIdMediaIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.whatsapp_media>>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<ReturnType<typeof client.whatsapp_media>>['delete']>[0]
        options?: Parameters<ReturnType<ReturnType<typeof client.whatsapp_media>>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<ReturnType<typeof client.whatsapp_media>>['delete']>[0]
            options?: Parameters<ReturnType<ReturnType<typeof client.whatsapp_media>>['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client
          .whatsapp_media(params)(params2)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostWhatsappMessagesKey() {
  return ['whatsapp_messages', '/whatsapp_messages', 'POST'] as const
}

export function usePostWhatsappMessages<
  TError = Exclude<Awaited<ReturnType<typeof client.whatsapp_messages.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.whatsapp_messages.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.whatsapp_messages.post>[0]
      options?: Parameters<typeof client.whatsapp_messages.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostWhatsappMessagesKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.whatsapp_messages.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.whatsapp_messages.post>[0]
        options?: Parameters<typeof client.whatsapp_messages.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.whatsapp_messages.post>[0]
            options?: Parameters<typeof client.whatsapp_messages.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.whatsapp_messages.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPatchWhatsappMessagesMessageIdKey() {
  return ['whatsapp_messages', '/whatsapp_messages/{message_id}', 'PATCH'] as const
}

export function usePatchWhatsappMessagesMessageId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.whatsapp_messages>['patch']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.whatsapp_messages>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.whatsapp_messages>['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.whatsapp_messages>['patch']>[0]
        options?: Parameters<ReturnType<typeof client.whatsapp_messages>['patch']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPatchWhatsappMessagesMessageIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.whatsapp_messages>['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.whatsapp_messages>['patch']>[0]
        options?: Parameters<ReturnType<typeof client.whatsapp_messages>['patch']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.whatsapp_messages>['patch']>[0]
            options?: Parameters<ReturnType<typeof client.whatsapp_messages>['patch']>[1]
          }
        },
      ) => {
        const { data, error } = await client.whatsapp_messages(params).patch(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetWhatsappUsageAggregationsKey(
  options?: Parameters<typeof client.whatsapp_usage_aggregations.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['whatsapp_usage_aggregations', '/whatsapp_usage_aggregations', keyArgs] as const
}

export function useGetWhatsappUsageAggregations<
  TError = Exclude<
    Awaited<ReturnType<typeof client.whatsapp_usage_aggregations.get>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.whatsapp_usage_aggregations.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.whatsapp_usage_aggregations.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetWhatsappUsageAggregationsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<typeof client.whatsapp_usage_aggregations.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.whatsapp_usage_aggregations.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetWhatsappUsageAggregations<
  TError = Exclude<
    Awaited<ReturnType<typeof client.whatsapp_usage_aggregations.get>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.whatsapp_usage_aggregations.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.whatsapp_usage_aggregations.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetWhatsappUsageAggregationsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<typeof client.whatsapp_usage_aggregations.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.whatsapp_usage_aggregations.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetWhatsappUsersWhatsappUserIdKey(
  params: Parameters<typeof client.whatsapp_users>[0],
) {
  return ['whatsapp_users', '/whatsapp_users/{whatsapp_user_id}', params] as const
}

export function useGetWhatsappUsersWhatsappUserId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.whatsapp_users>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.whatsapp_users>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.whatsapp_users>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.whatsapp_users>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetWhatsappUsersWhatsappUserIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.whatsapp_users>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.whatsapp_users(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetWhatsappUsersWhatsappUserId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.whatsapp_users>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.whatsapp_users>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.whatsapp_users>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.whatsapp_users>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetWhatsappUsersWhatsappUserIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.whatsapp_users>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.whatsapp_users(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPatchWhatsappUsersWhatsappUserIdKey() {
  return ['whatsapp_users', '/whatsapp_users/{whatsapp_user_id}', 'PATCH'] as const
}

export function usePatchWhatsappUsersWhatsappUserId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.whatsapp_users>['patch']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.whatsapp_users>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.whatsapp_users>['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.whatsapp_users>['patch']>[0]
        options?: Parameters<ReturnType<typeof client.whatsapp_users>['patch']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPatchWhatsappUsersWhatsappUserIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.whatsapp_users>['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.whatsapp_users>['patch']>[0]
        options?: Parameters<ReturnType<typeof client.whatsapp_users>['patch']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.whatsapp_users>['patch']>[0]
            options?: Parameters<ReturnType<typeof client.whatsapp_users>['patch']>[1]
          }
        },
      ) => {
        const { data, error } = await client.whatsapp_users(params).patch(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetWirelessDetailRecordsReportsKey(
  options?: Parameters<typeof client.wireless.detail_records_reports.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['wireless', '/wireless/detail_records_reports', keyArgs] as const
}

export function useGetWirelessDetailRecordsReports<
  TError = Exclude<
    Awaited<ReturnType<typeof client.wireless.detail_records_reports.get>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.wireless.detail_records_reports.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.wireless.detail_records_reports.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetWirelessDetailRecordsReportsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<typeof client.wireless.detail_records_reports.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.wireless.detail_records_reports.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetWirelessDetailRecordsReports<
  TError = Exclude<
    Awaited<ReturnType<typeof client.wireless.detail_records_reports.get>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.wireless.detail_records_reports.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.wireless.detail_records_reports.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetWirelessDetailRecordsReportsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<typeof client.wireless.detail_records_reports.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.wireless.detail_records_reports.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostWirelessDetailRecordsReportsKey() {
  return ['wireless', '/wireless/detail_records_reports', 'POST'] as const
}

export function usePostWirelessDetailRecordsReports<
  TError = Exclude<
    Awaited<ReturnType<typeof client.wireless.detail_records_reports.post>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.wireless.detail_records_reports.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.wireless.detail_records_reports.post>[0]
      options?: Parameters<typeof client.wireless.detail_records_reports.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostWirelessDetailRecordsReportsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.wireless.detail_records_reports.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.wireless.detail_records_reports.post>[0]
        options?: Parameters<typeof client.wireless.detail_records_reports.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.wireless.detail_records_reports.post>[0]
            options?: Parameters<typeof client.wireless.detail_records_reports.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.wireless.detail_records_reports.post(
          arg.body,
          arg.options,
        )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetWirelessDetailRecordsReportsIdKey(
  params: Parameters<typeof client.wireless.detail_records_reports>[0],
) {
  return ['wireless', '/wireless/detail_records_reports/{id}', params] as const
}

export function useGetWirelessDetailRecordsReportsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.wireless.detail_records_reports>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.wireless.detail_records_reports>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.wireless.detail_records_reports>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.wireless.detail_records_reports>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetWirelessDetailRecordsReportsIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.wireless.detail_records_reports>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.wireless
          .detail_records_reports(params)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetWirelessDetailRecordsReportsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.wireless.detail_records_reports>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.wireless.detail_records_reports>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.wireless.detail_records_reports>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.wireless.detail_records_reports>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetWirelessDetailRecordsReportsIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.wireless.detail_records_reports>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.wireless
          .detail_records_reports(params)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getDeleteWirelessDetailRecordsReportsIdKey() {
  return ['wireless', '/wireless/detail_records_reports/{id}', 'DELETE'] as const
}

export function useDeleteWirelessDetailRecordsReportsId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.wireless.detail_records_reports>['delete']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.wireless.detail_records_reports>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.wireless.detail_records_reports>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.wireless.detail_records_reports>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.wireless.detail_records_reports>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteWirelessDetailRecordsReportsIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.wireless.detail_records_reports>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.wireless.detail_records_reports>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.wireless.detail_records_reports>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<
              ReturnType<typeof client.wireless.detail_records_reports>['delete']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.wireless.detail_records_reports>['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.wireless
          .detail_records_reports(params)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}
