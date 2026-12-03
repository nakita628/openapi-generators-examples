import useSWR from 'swr'
import useSWRImmutable from 'swr/immutable'
import type { Key, SWRConfiguration } from 'swr'
import useSWRMutation from 'swr/mutation'
import type { SWRMutationConfiguration } from 'swr/mutation'
import { client } from '../lib'

export function getAccessSettingsKey() {
  return ['access_settings'] as const
}

export function getAlertsKey() {
  return ['alerts'] as const
}

export function getApiKeysKey() {
  return ['api_keys'] as const
}

export function getAsmKey() {
  return ['asm'] as const
}

export function getBrowsersKey() {
  return ['browsers'] as const
}

export function getCampaignsKey() {
  return ['campaigns'] as const
}

export function getCategoriesKey() {
  return ['categories'] as const
}

export function getClientsKey() {
  return ['clients'] as const
}

export function getContactdbKey() {
  return ['contactdb'] as const
}

export function getDesignsKey() {
  return ['designs'] as const
}

export function getDevicesKey() {
  return ['devices'] as const
}

export function getGeoKey() {
  return ['geo'] as const
}

export function getIpsKey() {
  return ['ips'] as const
}

export function getMailKey() {
  return ['mail'] as const
}

export function getMailSettingsKey() {
  return ['mail_settings'] as const
}

export function getMailboxProvidersKey() {
  return ['mailbox_providers'] as const
}

export function getMarketingKey() {
  return ['marketing'] as const
}

export function getMessagesKey() {
  return ['messages'] as const
}

export function getPartnerSettingsKey() {
  return ['partner_settings'] as const
}

export function getScopesKey() {
  return ['scopes'] as const
}

export function getSendersKey() {
  return ['senders'] as const
}

export function getSsoKey() {
  return ['sso'] as const
}

export function getStatsKey() {
  return ['stats'] as const
}

export function getSubusersKey() {
  return ['subusers'] as const
}

export function getSuppressionKey() {
  return ['suppression'] as const
}

export function getTeammatesKey() {
  return ['teammates'] as const
}

export function getTemplatesKey() {
  return ['templates'] as const
}

export function getTrackingSettingsKey() {
  return ['tracking_settings'] as const
}

export function getUserKey() {
  return ['user'] as const
}

export function getValidationsKey() {
  return ['validations'] as const
}

export function getVerifiedSendersKey() {
  return ['verified_senders'] as const
}

export function getWhitelabelKey() {
  return ['whitelabel'] as const
}

export function getGetAccessSettingsActivityKey(
  options?: Parameters<typeof client.access_settings.activity.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['access_settings', '/access_settings/activity', keyArgs] as const
}

export function useGetAccessSettingsActivity<
  TError = Exclude<Awaited<ReturnType<typeof client.access_settings.activity.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.access_settings.activity.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.access_settings.activity.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetAccessSettingsActivityKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<typeof client.access_settings.activity.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.access_settings.activity.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetAccessSettingsActivity<
  TError = Exclude<Awaited<ReturnType<typeof client.access_settings.activity.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.access_settings.activity.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.access_settings.activity.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetAccessSettingsActivityKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<typeof client.access_settings.activity.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.access_settings.activity.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetAccessSettingsWhitelistKey() {
  return ['access_settings', '/access_settings/whitelist'] as const
}

export function useGetAccessSettingsWhitelist<
  TError = Exclude<Awaited<ReturnType<typeof client.access_settings.whitelist.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.access_settings.whitelist.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.access_settings.whitelist.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetAccessSettingsWhitelistKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<typeof client.access_settings.whitelist.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.access_settings.whitelist.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetAccessSettingsWhitelist<
  TError = Exclude<Awaited<ReturnType<typeof client.access_settings.whitelist.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.access_settings.whitelist.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.access_settings.whitelist.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetAccessSettingsWhitelistKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<typeof client.access_settings.whitelist.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.access_settings.whitelist.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostAccessSettingsWhitelistKey() {
  return ['access_settings', '/access_settings/whitelist', 'POST'] as const
}

export function usePostAccessSettingsWhitelist<
  TError = Exclude<
    Awaited<ReturnType<typeof client.access_settings.whitelist.post>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.access_settings.whitelist.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.access_settings.whitelist.post>[0]
      options?: Parameters<typeof client.access_settings.whitelist.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostAccessSettingsWhitelistKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.access_settings.whitelist.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.access_settings.whitelist.post>[0]
        options?: Parameters<typeof client.access_settings.whitelist.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.access_settings.whitelist.post>[0]
            options?: Parameters<typeof client.access_settings.whitelist.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.access_settings.whitelist.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteAccessSettingsWhitelistKey() {
  return ['access_settings', '/access_settings/whitelist', 'DELETE'] as const
}

export function useDeleteAccessSettingsWhitelist<
  TError = Exclude<
    Awaited<ReturnType<typeof client.access_settings.whitelist.delete>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.access_settings.whitelist.delete>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.access_settings.whitelist.delete>[0]
      options?: Parameters<typeof client.access_settings.whitelist.delete>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteAccessSettingsWhitelistKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.access_settings.whitelist.delete>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.access_settings.whitelist.delete>[0]
        options?: Parameters<typeof client.access_settings.whitelist.delete>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.access_settings.whitelist.delete>[0]
            options?: Parameters<typeof client.access_settings.whitelist.delete>[1]
          }
        },
      ) => {
        const { data, error } = await client.access_settings.whitelist.delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetAccessSettingsWhitelistRuleIdKey(
  params: Parameters<typeof client.access_settings.whitelist>[0],
) {
  return ['access_settings', '/access_settings/whitelist/{rule_id}', params] as const
}

export function useGetAccessSettingsWhitelistRuleId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.access_settings.whitelist>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.access_settings.whitelist>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.access_settings.whitelist>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.access_settings.whitelist>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetAccessSettingsWhitelistRuleIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.access_settings.whitelist>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.access_settings.whitelist(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetAccessSettingsWhitelistRuleId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.access_settings.whitelist>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.access_settings.whitelist>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.access_settings.whitelist>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.access_settings.whitelist>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetAccessSettingsWhitelistRuleIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.access_settings.whitelist>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.access_settings.whitelist(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getDeleteAccessSettingsWhitelistRuleIdKey() {
  return ['access_settings', '/access_settings/whitelist/{rule_id}', 'DELETE'] as const
}

export function useDeleteAccessSettingsWhitelistRuleId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.access_settings.whitelist>['delete']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.access_settings.whitelist>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.access_settings.whitelist>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.access_settings.whitelist>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.access_settings.whitelist>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteAccessSettingsWhitelistRuleIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.access_settings.whitelist>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.access_settings.whitelist>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.access_settings.whitelist>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.access_settings.whitelist>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.access_settings.whitelist>['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client.access_settings
          .whitelist(params)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetAlertsKey() {
  return ['alerts', '/alerts'] as const
}

export function useGetAlerts<
  TError = Exclude<Awaited<ReturnType<typeof client.alerts.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.alerts.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.alerts.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetAlertsKey() : customKey) : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.alerts.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.alerts.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetAlerts<
  TError = Exclude<Awaited<ReturnType<typeof client.alerts.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.alerts.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.alerts.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetAlertsKey() : customKey) : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.alerts.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.alerts.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostAlertsKey() {
  return ['alerts', '/alerts', 'POST'] as const
}

export function usePostAlerts<
  TError = Exclude<Awaited<ReturnType<typeof client.alerts.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.alerts.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.alerts.post>[0]
      options?: Parameters<typeof client.alerts.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostAlertsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.alerts.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.alerts.post>[0]
        options?: Parameters<typeof client.alerts.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.alerts.post>[0]
            options?: Parameters<typeof client.alerts.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.alerts.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetAlertsAlertIdKey(params: Parameters<typeof client.alerts>[0]) {
  return ['alerts', '/alerts/{alert_id}', params] as const
}

export function useGetAlertsAlertId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.alerts>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.alerts>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.alerts>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.alerts>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetAlertsAlertIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.alerts>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.alerts(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetAlertsAlertId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.alerts>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.alerts>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.alerts>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.alerts>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetAlertsAlertIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.alerts>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.alerts(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getDeleteAlertsAlertIdKey() {
  return ['alerts', '/alerts/{alert_id}', 'DELETE'] as const
}

export function useDeleteAlertsAlertId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.alerts>['delete']>>['error'], null>,
>(
  params: Parameters<typeof client.alerts>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.alerts>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.alerts>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.alerts>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteAlertsAlertIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.alerts>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.alerts>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.alerts>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.alerts>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.alerts>['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client.alerts(params).delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPatchAlertsAlertIdKey() {
  return ['alerts', '/alerts/{alert_id}', 'PATCH'] as const
}

export function usePatchAlertsAlertId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.alerts>['patch']>>['error'], null>,
>(
  params: Parameters<typeof client.alerts>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.alerts>['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.alerts>['patch']>[0]
        options?: Parameters<ReturnType<typeof client.alerts>['patch']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPatchAlertsAlertIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.alerts>['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.alerts>['patch']>[0]
        options?: Parameters<ReturnType<typeof client.alerts>['patch']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.alerts>['patch']>[0]
            options?: Parameters<ReturnType<typeof client.alerts>['patch']>[1]
          }
        },
      ) => {
        const { data, error } = await client.alerts(params).patch(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetApiKeysKey(options?: Parameters<typeof client.api_keys.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api_keys', '/api_keys', keyArgs] as const
}

export function useGetApiKeys<
  TError = Exclude<Awaited<ReturnType<typeof client.api_keys.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.api_keys.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.api_keys.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiKeysKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.api_keys.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api_keys.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiKeys<
  TError = Exclude<Awaited<ReturnType<typeof client.api_keys.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.api_keys.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.api_keys.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiKeysKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.api_keys.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api_keys.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostApiKeysKey() {
  return ['api_keys', '/api_keys', 'POST'] as const
}

export function usePostApiKeys<
  TError = Exclude<Awaited<ReturnType<typeof client.api_keys.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.api_keys.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.api_keys.post>[0]
      options?: Parameters<typeof client.api_keys.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiKeysKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.api_keys.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.api_keys.post>[0]
        options?: Parameters<typeof client.api_keys.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.api_keys.post>[0]
            options?: Parameters<typeof client.api_keys.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.api_keys.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetApiKeysApiKeyIdKey(params: Parameters<typeof client.api_keys>[0]) {
  return ['api_keys', '/api_keys/{api_key_id}', params] as const
}

export function useGetApiKeysApiKeyId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.api_keys>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.api_keys>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api_keys>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.api_keys>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiKeysApiKeyIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api_keys>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api_keys(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiKeysApiKeyId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.api_keys>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.api_keys>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api_keys>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.api_keys>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiKeysApiKeyIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api_keys>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api_keys(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutApiKeysApiKeyIdKey() {
  return ['api_keys', '/api_keys/{api_key_id}', 'PUT'] as const
}

export function usePutApiKeysApiKeyId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.api_keys>['put']>>['error'], null>,
>(
  params: Parameters<typeof client.api_keys>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api_keys>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.api_keys>['put']>[0]
        options?: Parameters<ReturnType<typeof client.api_keys>['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutApiKeysApiKeyIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api_keys>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.api_keys>['put']>[0]
        options?: Parameters<ReturnType<typeof client.api_keys>['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.api_keys>['put']>[0]
            options?: Parameters<ReturnType<typeof client.api_keys>['put']>[1]
          }
        },
      ) => {
        const { data, error } = await client.api_keys(params).put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteApiKeysApiKeyIdKey() {
  return ['api_keys', '/api_keys/{api_key_id}', 'DELETE'] as const
}

export function useDeleteApiKeysApiKeyId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api_keys>['delete']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api_keys>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api_keys>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.api_keys>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.api_keys>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteApiKeysApiKeyIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api_keys>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.api_keys>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.api_keys>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.api_keys>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.api_keys>['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client.api_keys(params).delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPatchApiKeysApiKeyIdKey() {
  return ['api_keys', '/api_keys/{api_key_id}', 'PATCH'] as const
}

export function usePatchApiKeysApiKeyId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.api_keys>['patch']>>['error'], null>,
>(
  params: Parameters<typeof client.api_keys>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api_keys>['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.api_keys>['patch']>[0]
        options?: Parameters<ReturnType<typeof client.api_keys>['patch']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPatchApiKeysApiKeyIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api_keys>['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.api_keys>['patch']>[0]
        options?: Parameters<ReturnType<typeof client.api_keys>['patch']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.api_keys>['patch']>[0]
            options?: Parameters<ReturnType<typeof client.api_keys>['patch']>[1]
          }
        },
      ) => {
        const { data, error } = await client.api_keys(params).patch(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetAsmGroupsKey(options?: Parameters<typeof client.asm.groups.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['asm', '/asm/groups', keyArgs] as const
}

export function useGetAsmGroups<
  TError = Exclude<Awaited<ReturnType<typeof client.asm.groups.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.asm.groups.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.asm.groups.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetAsmGroupsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.asm.groups.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.asm.groups.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetAsmGroups<
  TError = Exclude<Awaited<ReturnType<typeof client.asm.groups.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.asm.groups.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.asm.groups.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetAsmGroupsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.asm.groups.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.asm.groups.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostAsmGroupsKey() {
  return ['asm', '/asm/groups', 'POST'] as const
}

export function usePostAsmGroups<
  TError = Exclude<Awaited<ReturnType<typeof client.asm.groups.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.asm.groups.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.asm.groups.post>[0]
      options?: Parameters<typeof client.asm.groups.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostAsmGroupsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.asm.groups.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.asm.groups.post>[0]
        options?: Parameters<typeof client.asm.groups.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.asm.groups.post>[0]
            options?: Parameters<typeof client.asm.groups.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.asm.groups.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetAsmGroupsGroupIdKey(params: Parameters<typeof client.asm.groups>[0]) {
  return ['asm', '/asm/groups/{group_id}', params] as const
}

export function useGetAsmGroupsGroupId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.asm.groups>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.asm.groups>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.asm.groups>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.asm.groups>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetAsmGroupsGroupIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.asm.groups>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.asm.groups(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetAsmGroupsGroupId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.asm.groups>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.asm.groups>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.asm.groups>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.asm.groups>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetAsmGroupsGroupIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.asm.groups>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.asm.groups(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getDeleteAsmGroupsGroupIdKey() {
  return ['asm', '/asm/groups/{group_id}', 'DELETE'] as const
}

export function useDeleteAsmGroupsGroupId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.asm.groups>['delete']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.asm.groups>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.asm.groups>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.asm.groups>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.asm.groups>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteAsmGroupsGroupIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.asm.groups>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.asm.groups>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.asm.groups>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.asm.groups>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.asm.groups>['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client.asm.groups(params).delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPatchAsmGroupsGroupIdKey() {
  return ['asm', '/asm/groups/{group_id}', 'PATCH'] as const
}

export function usePatchAsmGroupsGroupId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.asm.groups>['patch']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.asm.groups>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.asm.groups>['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.asm.groups>['patch']>[0]
        options?: Parameters<ReturnType<typeof client.asm.groups>['patch']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPatchAsmGroupsGroupIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.asm.groups>['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.asm.groups>['patch']>[0]
        options?: Parameters<ReturnType<typeof client.asm.groups>['patch']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.asm.groups>['patch']>[0]
            options?: Parameters<ReturnType<typeof client.asm.groups>['patch']>[1]
          }
        },
      ) => {
        const { data, error } = await client.asm.groups(params).patch(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetAsmGroupsGroupIdSuppressionsKey(
  params: Parameters<typeof client.asm.groups>[0],
) {
  return ['asm', '/asm/groups/{group_id}/suppressions', params] as const
}

export function useGetAsmGroupsGroupIdSuppressions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.asm.groups>['suppressions']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.asm.groups>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.asm.groups>['suppressions']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.asm.groups>['suppressions']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetAsmGroupsGroupIdSuppressionsKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.asm.groups>['suppressions']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.asm.groups(params).suppressions.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetAsmGroupsGroupIdSuppressions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.asm.groups>['suppressions']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.asm.groups>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.asm.groups>['suppressions']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.asm.groups>['suppressions']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetAsmGroupsGroupIdSuppressionsKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.asm.groups>['suppressions']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.asm.groups(params).suppressions.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostAsmGroupsGroupIdSuppressionsKey() {
  return ['asm', '/asm/groups/{group_id}/suppressions', 'POST'] as const
}

export function usePostAsmGroupsGroupIdSuppressions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.asm.groups>['suppressions']['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.asm.groups>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.asm.groups>['suppressions']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.asm.groups>['suppressions']['post']>[0]
        options?: Parameters<ReturnType<typeof client.asm.groups>['suppressions']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostAsmGroupsGroupIdSuppressionsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.asm.groups>['suppressions']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.asm.groups>['suppressions']['post']>[0]
        options?: Parameters<ReturnType<typeof client.asm.groups>['suppressions']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.asm.groups>['suppressions']['post']>[0]
            options?: Parameters<ReturnType<typeof client.asm.groups>['suppressions']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.asm
          .groups(params)
          .suppressions.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostAsmGroupsGroupIdSuppressionsSearchKey() {
  return ['asm', '/asm/groups/{group_id}/suppressions/search', 'POST'] as const
}

export function usePostAsmGroupsGroupIdSuppressionsSearch<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.asm.groups>['suppressions']['search']['post']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.asm.groups>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.asm.groups>['suppressions']['search']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.asm.groups>['suppressions']['search']['post']>[0]
        options?: Parameters<
          ReturnType<typeof client.asm.groups>['suppressions']['search']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostAsmGroupsGroupIdSuppressionsSearchKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.asm.groups>['suppressions']['search']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.asm.groups>['suppressions']['search']['post']>[0]
        options?: Parameters<
          ReturnType<typeof client.asm.groups>['suppressions']['search']['post']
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
              ReturnType<typeof client.asm.groups>['suppressions']['search']['post']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.asm.groups>['suppressions']['search']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.asm
          .groups(params)
          .suppressions.search.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteAsmGroupsGroupIdSuppressionsEmailKey() {
  return ['asm', '/asm/groups/{group_id}/suppressions/{email}', 'DELETE'] as const
}

export function useDeleteAsmGroupsGroupIdSuppressionsEmail<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.asm.groups>['suppressions']>['delete']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.asm.groups>[0],
  params2: Parameters<ReturnType<typeof client.asm.groups>['suppressions']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.asm.groups>['suppressions']>['delete']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<ReturnType<typeof client.asm.groups>['suppressions']>['delete']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.asm.groups>['suppressions']>['delete']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteAsmGroupsGroupIdSuppressionsEmailKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.asm.groups>['suppressions']>['delete']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<ReturnType<typeof client.asm.groups>['suppressions']>['delete']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.asm.groups>['suppressions']>['delete']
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
              ReturnType<ReturnType<typeof client.asm.groups>['suppressions']>['delete']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.asm.groups>['suppressions']>['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.asm
          .groups(params)
          .suppressions(params2)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetAsmSuppressionsKey() {
  return ['asm', '/asm/suppressions'] as const
}

export function useGetAsmSuppressions<
  TError = Exclude<Awaited<ReturnType<typeof client.asm.suppressions.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.asm.suppressions.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.asm.suppressions.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetAsmSuppressionsKey() : customKey) : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.asm.suppressions.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.asm.suppressions.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetAsmSuppressions<
  TError = Exclude<Awaited<ReturnType<typeof client.asm.suppressions.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.asm.suppressions.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.asm.suppressions.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetAsmSuppressionsKey() : customKey) : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.asm.suppressions.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.asm.suppressions.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostAsmSuppressionsGlobalKey() {
  return ['asm', '/asm/suppressions/global', 'POST'] as const
}

export function usePostAsmSuppressionsGlobal<
  TError = Exclude<Awaited<ReturnType<typeof client.asm.suppressions.global.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.asm.suppressions.global.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.asm.suppressions.global.post>[0]
      options?: Parameters<typeof client.asm.suppressions.global.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostAsmSuppressionsGlobalKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.asm.suppressions.global.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.asm.suppressions.global.post>[0]
        options?: Parameters<typeof client.asm.suppressions.global.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.asm.suppressions.global.post>[0]
            options?: Parameters<typeof client.asm.suppressions.global.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.asm.suppressions.global.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetAsmSuppressionsGlobalEmailKey(
  params: Parameters<typeof client.asm.suppressions.global>[0],
) {
  return ['asm', '/asm/suppressions/global/{email}', params] as const
}

export function useGetAsmSuppressionsGlobalEmail<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.asm.suppressions.global>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.asm.suppressions.global>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.asm.suppressions.global>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.asm.suppressions.global>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetAsmSuppressionsGlobalEmailKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.asm.suppressions.global>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.asm.suppressions.global(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetAsmSuppressionsGlobalEmail<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.asm.suppressions.global>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.asm.suppressions.global>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.asm.suppressions.global>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.asm.suppressions.global>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetAsmSuppressionsGlobalEmailKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.asm.suppressions.global>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.asm.suppressions.global(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getDeleteAsmSuppressionsGlobalEmailKey() {
  return ['asm', '/asm/suppressions/global/{email}', 'DELETE'] as const
}

export function useDeleteAsmSuppressionsGlobalEmail<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.asm.suppressions.global>['delete']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.asm.suppressions.global>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.asm.suppressions.global>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.asm.suppressions.global>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.asm.suppressions.global>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteAsmSuppressionsGlobalEmailKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.asm.suppressions.global>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.asm.suppressions.global>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.asm.suppressions.global>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.asm.suppressions.global>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.asm.suppressions.global>['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client.asm.suppressions
          .global(params)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetAsmSuppressionsEmailKey(
  params: Parameters<typeof client.asm.suppressions>[0],
) {
  return ['asm', '/asm/suppressions/{email}', params] as const
}

export function useGetAsmSuppressionsEmail<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.asm.suppressions>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.asm.suppressions>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.asm.suppressions>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.asm.suppressions>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetAsmSuppressionsEmailKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.asm.suppressions>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.asm.suppressions(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetAsmSuppressionsEmail<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.asm.suppressions>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.asm.suppressions>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.asm.suppressions>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.asm.suppressions>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetAsmSuppressionsEmailKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.asm.suppressions>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.asm.suppressions(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetBrowsersStatsKey(options: Parameters<typeof client.browsers.stats.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['browsers', '/browsers/stats', keyArgs] as const
}

export function useGetBrowsersStats<
  TError = Exclude<Awaited<ReturnType<typeof client.browsers.stats.get>>['error'], null>,
>(options: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.browsers.stats.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.browsers.stats.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetBrowsersStatsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.browsers.stats.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.browsers.stats.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetBrowsersStats<
  TError = Exclude<Awaited<ReturnType<typeof client.browsers.stats.get>>['error'], null>,
>(options: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.browsers.stats.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.browsers.stats.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetBrowsersStatsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.browsers.stats.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.browsers.stats.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetCampaignsKey(options?: Parameters<typeof client.campaigns.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['campaigns', '/campaigns', keyArgs] as const
}

export function useGetCampaigns<
  TError = Exclude<Awaited<ReturnType<typeof client.campaigns.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.campaigns.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.campaigns.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetCampaignsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.campaigns.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.campaigns.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetCampaigns<
  TError = Exclude<Awaited<ReturnType<typeof client.campaigns.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.campaigns.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.campaigns.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetCampaignsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.campaigns.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.campaigns.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostCampaignsKey() {
  return ['campaigns', '/campaigns', 'POST'] as const
}

export function usePostCampaigns<
  TError = Exclude<Awaited<ReturnType<typeof client.campaigns.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.campaigns.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.campaigns.post>[0]
      options?: Parameters<typeof client.campaigns.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostCampaignsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.campaigns.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.campaigns.post>[0]
        options?: Parameters<typeof client.campaigns.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.campaigns.post>[0]
            options?: Parameters<typeof client.campaigns.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.campaigns.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetCampaignsCampaignIdKey(params: Parameters<typeof client.campaigns>[0]) {
  return ['campaigns', '/campaigns/{campaign_id}', params] as const
}

export function useGetCampaignsCampaignId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.campaigns>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.campaigns>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.campaigns>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.campaigns>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetCampaignsCampaignIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.campaigns>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.campaigns(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetCampaignsCampaignId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.campaigns>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.campaigns>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.campaigns>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.campaigns>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetCampaignsCampaignIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.campaigns>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.campaigns(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getDeleteCampaignsCampaignIdKey() {
  return ['campaigns', '/campaigns/{campaign_id}', 'DELETE'] as const
}

export function useDeleteCampaignsCampaignId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.campaigns>['delete']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.campaigns>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.campaigns>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.campaigns>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.campaigns>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteCampaignsCampaignIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.campaigns>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.campaigns>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.campaigns>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.campaigns>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.campaigns>['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client.campaigns(params).delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPatchCampaignsCampaignIdKey() {
  return ['campaigns', '/campaigns/{campaign_id}', 'PATCH'] as const
}

export function usePatchCampaignsCampaignId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.campaigns>['patch']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.campaigns>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.campaigns>['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.campaigns>['patch']>[0]
        options?: Parameters<ReturnType<typeof client.campaigns>['patch']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPatchCampaignsCampaignIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.campaigns>['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.campaigns>['patch']>[0]
        options?: Parameters<ReturnType<typeof client.campaigns>['patch']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.campaigns>['patch']>[0]
            options?: Parameters<ReturnType<typeof client.campaigns>['patch']>[1]
          }
        },
      ) => {
        const { data, error } = await client.campaigns(params).patch(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetCampaignsCampaignIdSchedulesKey(
  params: Parameters<typeof client.campaigns>[0],
) {
  return ['campaigns', '/campaigns/{campaign_id}/schedules', params] as const
}

export function useGetCampaignsCampaignIdSchedules<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.campaigns>['schedules']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.campaigns>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.campaigns>['schedules']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.campaigns>['schedules']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetCampaignsCampaignIdSchedulesKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.campaigns>['schedules']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.campaigns(params).schedules.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetCampaignsCampaignIdSchedules<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.campaigns>['schedules']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.campaigns>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.campaigns>['schedules']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.campaigns>['schedules']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetCampaignsCampaignIdSchedulesKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.campaigns>['schedules']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.campaigns(params).schedules.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostCampaignsCampaignIdSchedulesKey() {
  return ['campaigns', '/campaigns/{campaign_id}/schedules', 'POST'] as const
}

export function usePostCampaignsCampaignIdSchedules<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.campaigns>['schedules']['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.campaigns>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.campaigns>['schedules']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.campaigns>['schedules']['post']>[0]
        options?: Parameters<ReturnType<typeof client.campaigns>['schedules']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostCampaignsCampaignIdSchedulesKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.campaigns>['schedules']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.campaigns>['schedules']['post']>[0]
        options?: Parameters<ReturnType<typeof client.campaigns>['schedules']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.campaigns>['schedules']['post']>[0]
            options?: Parameters<ReturnType<typeof client.campaigns>['schedules']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.campaigns(params).schedules.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteCampaignsCampaignIdSchedulesKey() {
  return ['campaigns', '/campaigns/{campaign_id}/schedules', 'DELETE'] as const
}

export function useDeleteCampaignsCampaignIdSchedules<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.campaigns>['schedules']['delete']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.campaigns>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.campaigns>['schedules']['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.campaigns>['schedules']['delete']>[0]
        options?: Parameters<ReturnType<typeof client.campaigns>['schedules']['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteCampaignsCampaignIdSchedulesKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.campaigns>['schedules']['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.campaigns>['schedules']['delete']>[0]
        options?: Parameters<ReturnType<typeof client.campaigns>['schedules']['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.campaigns>['schedules']['delete']>[0]
            options?: Parameters<ReturnType<typeof client.campaigns>['schedules']['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client
          .campaigns(params)
          .schedules.delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPatchCampaignsCampaignIdSchedulesKey() {
  return ['campaigns', '/campaigns/{campaign_id}/schedules', 'PATCH'] as const
}

export function usePatchCampaignsCampaignIdSchedules<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.campaigns>['schedules']['patch']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.campaigns>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.campaigns>['schedules']['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.campaigns>['schedules']['patch']>[0]
        options?: Parameters<ReturnType<typeof client.campaigns>['schedules']['patch']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPatchCampaignsCampaignIdSchedulesKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.campaigns>['schedules']['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.campaigns>['schedules']['patch']>[0]
        options?: Parameters<ReturnType<typeof client.campaigns>['schedules']['patch']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.campaigns>['schedules']['patch']>[0]
            options?: Parameters<ReturnType<typeof client.campaigns>['schedules']['patch']>[1]
          }
        },
      ) => {
        const { data, error } = await client
          .campaigns(params)
          .schedules.patch(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostCampaignsCampaignIdSchedulesNowKey() {
  return ['campaigns', '/campaigns/{campaign_id}/schedules/now', 'POST'] as const
}

export function usePostCampaignsCampaignIdSchedulesNow<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.campaigns>['schedules']['now']['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.campaigns>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.campaigns>['schedules']['now']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.campaigns>['schedules']['now']['post']>[0]
        options?: Parameters<ReturnType<typeof client.campaigns>['schedules']['now']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostCampaignsCampaignIdSchedulesNowKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.campaigns>['schedules']['now']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.campaigns>['schedules']['now']['post']>[0]
        options?: Parameters<ReturnType<typeof client.campaigns>['schedules']['now']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.campaigns>['schedules']['now']['post']>[0]
            options?: Parameters<ReturnType<typeof client.campaigns>['schedules']['now']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client
          .campaigns(params)
          .schedules.now.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostCampaignsCampaignIdSchedulesTestKey() {
  return ['campaigns', '/campaigns/{campaign_id}/schedules/test', 'POST'] as const
}

export function usePostCampaignsCampaignIdSchedulesTest<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.campaigns>['schedules']['test']['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.campaigns>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.campaigns>['schedules']['test']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.campaigns>['schedules']['test']['post']>[0]
        options?: Parameters<ReturnType<typeof client.campaigns>['schedules']['test']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostCampaignsCampaignIdSchedulesTestKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.campaigns>['schedules']['test']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.campaigns>['schedules']['test']['post']>[0]
        options?: Parameters<ReturnType<typeof client.campaigns>['schedules']['test']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.campaigns>['schedules']['test']['post']>[0]
            options?: Parameters<
              ReturnType<typeof client.campaigns>['schedules']['test']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .campaigns(params)
          .schedules.test.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetCategoriesKey(options?: Parameters<typeof client.categories.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['categories', '/categories', keyArgs] as const
}

export function useGetCategories<
  TError = Exclude<Awaited<ReturnType<typeof client.categories.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.categories.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.categories.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetCategoriesKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.categories.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.categories.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetCategories<
  TError = Exclude<Awaited<ReturnType<typeof client.categories.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.categories.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.categories.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetCategoriesKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.categories.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.categories.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetCategoriesStatsKey(
  options: Parameters<typeof client.categories.stats.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['categories', '/categories/stats', keyArgs] as const
}

export function useGetCategoriesStats<
  TError = Exclude<Awaited<ReturnType<typeof client.categories.stats.get>>['error'], null>,
>(options: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.categories.stats.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.categories.stats.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetCategoriesStatsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.categories.stats.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.categories.stats.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetCategoriesStats<
  TError = Exclude<Awaited<ReturnType<typeof client.categories.stats.get>>['error'], null>,
>(options: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.categories.stats.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.categories.stats.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetCategoriesStatsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.categories.stats.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.categories.stats.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetCategoriesStatsSumsKey(
  options: Parameters<typeof client.categories.stats.sums.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['categories', '/categories/stats/sums', keyArgs] as const
}

export function useGetCategoriesStatsSums<
  TError = Exclude<Awaited<ReturnType<typeof client.categories.stats.sums.get>>['error'], null>,
>(options: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.categories.stats.sums.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.categories.stats.sums.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetCategoriesStatsSumsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<typeof client.categories.stats.sums.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.categories.stats.sums.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetCategoriesStatsSums<
  TError = Exclude<Awaited<ReturnType<typeof client.categories.stats.sums.get>>['error'], null>,
>(options: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.categories.stats.sums.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.categories.stats.sums.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetCategoriesStatsSumsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<typeof client.categories.stats.sums.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.categories.stats.sums.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetClientsStatsKey(options: Parameters<typeof client.clients.stats.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['clients', '/clients/stats', keyArgs] as const
}

export function useGetClientsStats<
  TError = Exclude<Awaited<ReturnType<typeof client.clients.stats.get>>['error'], null>,
>(options: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.clients.stats.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.clients.stats.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetClientsStatsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.clients.stats.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.clients.stats.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetClientsStats<
  TError = Exclude<Awaited<ReturnType<typeof client.clients.stats.get>>['error'], null>,
>(options: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.clients.stats.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.clients.stats.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetClientsStatsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.clients.stats.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.clients.stats.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetClientsClientTypeStatsKey(
  params: Parameters<typeof client.clients>[0],
  options: Parameters<ReturnType<typeof client.clients>['stats']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['clients', '/clients/{client_type}/stats', params, keyArgs] as const
}

export function useGetClientsClientTypeStats<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.clients>['stats']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.clients>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.clients>['stats']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<ReturnType<typeof client.clients>['stats']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetClientsClientTypeStatsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.clients>['stats']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.clients(params).stats.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetClientsClientTypeStats<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.clients>['stats']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.clients>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.clients>['stats']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<ReturnType<typeof client.clients>['stats']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetClientsClientTypeStatsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.clients>['stats']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.clients(params).stats.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetContactdbCustomFieldsKey() {
  return ['contactdb', '/contactdb/custom_fields'] as const
}

export function useGetContactdbCustomFields<
  TError = Exclude<Awaited<ReturnType<typeof client.contactdb.custom_fields.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.contactdb.custom_fields.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.contactdb.custom_fields.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetContactdbCustomFieldsKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<typeof client.contactdb.custom_fields.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.contactdb.custom_fields.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetContactdbCustomFields<
  TError = Exclude<Awaited<ReturnType<typeof client.contactdb.custom_fields.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.contactdb.custom_fields.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.contactdb.custom_fields.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetContactdbCustomFieldsKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<typeof client.contactdb.custom_fields.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.contactdb.custom_fields.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostContactdbCustomFieldsKey() {
  return ['contactdb', '/contactdb/custom_fields', 'POST'] as const
}

export function usePostContactdbCustomFields<
  TError = Exclude<Awaited<ReturnType<typeof client.contactdb.custom_fields.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.contactdb.custom_fields.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.contactdb.custom_fields.post>[0]
      options?: Parameters<typeof client.contactdb.custom_fields.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostContactdbCustomFieldsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.contactdb.custom_fields.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.contactdb.custom_fields.post>[0]
        options?: Parameters<typeof client.contactdb.custom_fields.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.contactdb.custom_fields.post>[0]
            options?: Parameters<typeof client.contactdb.custom_fields.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.contactdb.custom_fields.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetContactdbCustomFieldsCustomFieldIdKey(
  params: Parameters<typeof client.contactdb.custom_fields>[0],
) {
  return ['contactdb', '/contactdb/custom_fields/{custom_field_id}', params] as const
}

export function useGetContactdbCustomFieldsCustomFieldId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.contactdb.custom_fields>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.contactdb.custom_fields>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.contactdb.custom_fields>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.contactdb.custom_fields>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetContactdbCustomFieldsCustomFieldIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.contactdb.custom_fields>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.contactdb.custom_fields(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetContactdbCustomFieldsCustomFieldId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.contactdb.custom_fields>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.contactdb.custom_fields>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.contactdb.custom_fields>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.contactdb.custom_fields>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetContactdbCustomFieldsCustomFieldIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.contactdb.custom_fields>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.contactdb.custom_fields(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getDeleteContactdbCustomFieldsCustomFieldIdKey() {
  return ['contactdb', '/contactdb/custom_fields/{custom_field_id}', 'DELETE'] as const
}

export function useDeleteContactdbCustomFieldsCustomFieldId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.contactdb.custom_fields>['delete']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.contactdb.custom_fields>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.contactdb.custom_fields>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.contactdb.custom_fields>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.contactdb.custom_fields>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteContactdbCustomFieldsCustomFieldIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.contactdb.custom_fields>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.contactdb.custom_fields>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.contactdb.custom_fields>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.contactdb.custom_fields>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.contactdb.custom_fields>['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client.contactdb
          .custom_fields(params)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetContactdbListsKey() {
  return ['contactdb', '/contactdb/lists'] as const
}

export function useGetContactdbLists<
  TError = Exclude<Awaited<ReturnType<typeof client.contactdb.lists.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.contactdb.lists.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.contactdb.lists.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetContactdbListsKey() : customKey) : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.contactdb.lists.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.contactdb.lists.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetContactdbLists<
  TError = Exclude<Awaited<ReturnType<typeof client.contactdb.lists.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.contactdb.lists.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.contactdb.lists.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetContactdbListsKey() : customKey) : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.contactdb.lists.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.contactdb.lists.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostContactdbListsKey() {
  return ['contactdb', '/contactdb/lists', 'POST'] as const
}

export function usePostContactdbLists<
  TError = Exclude<Awaited<ReturnType<typeof client.contactdb.lists.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.contactdb.lists.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.contactdb.lists.post>[0]
      options?: Parameters<typeof client.contactdb.lists.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostContactdbListsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.contactdb.lists.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.contactdb.lists.post>[0]
        options?: Parameters<typeof client.contactdb.lists.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.contactdb.lists.post>[0]
            options?: Parameters<typeof client.contactdb.lists.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.contactdb.lists.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteContactdbListsKey() {
  return ['contactdb', '/contactdb/lists', 'DELETE'] as const
}

export function useDeleteContactdbLists<
  TError = Exclude<Awaited<ReturnType<typeof client.contactdb.lists.delete>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.contactdb.lists.delete>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.contactdb.lists.delete>[0]
      options?: Parameters<typeof client.contactdb.lists.delete>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteContactdbListsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.contactdb.lists.delete>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.contactdb.lists.delete>[0]
        options?: Parameters<typeof client.contactdb.lists.delete>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.contactdb.lists.delete>[0]
            options?: Parameters<typeof client.contactdb.lists.delete>[1]
          }
        },
      ) => {
        const { data, error } = await client.contactdb.lists.delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetContactdbListsListIdKey(
  params: Parameters<typeof client.contactdb.lists>[0],
  options?: Parameters<ReturnType<typeof client.contactdb.lists>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['contactdb', '/contactdb/lists/{list_id}', params, keyArgs] as const
}

export function useGetContactdbListsListId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.contactdb.lists>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.contactdb.lists>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.contactdb.lists>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.contactdb.lists>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetContactdbListsListIdKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.contactdb.lists>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.contactdb.lists(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetContactdbListsListId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.contactdb.lists>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.contactdb.lists>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.contactdb.lists>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.contactdb.lists>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetContactdbListsListIdKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.contactdb.lists>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.contactdb.lists(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getDeleteContactdbListsListIdKey() {
  return ['contactdb', '/contactdb/lists/{list_id}', 'DELETE'] as const
}

export function useDeleteContactdbListsListId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.contactdb.lists>['delete']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.contactdb.lists>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.contactdb.lists>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.contactdb.lists>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.contactdb.lists>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteContactdbListsListIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.contactdb.lists>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.contactdb.lists>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.contactdb.lists>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.contactdb.lists>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.contactdb.lists>['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client.contactdb.lists(params).delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPatchContactdbListsListIdKey() {
  return ['contactdb', '/contactdb/lists/{list_id}', 'PATCH'] as const
}

export function usePatchContactdbListsListId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.contactdb.lists>['patch']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.contactdb.lists>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.contactdb.lists>['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.contactdb.lists>['patch']>[0]
        options: Parameters<ReturnType<typeof client.contactdb.lists>['patch']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPatchContactdbListsListIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.contactdb.lists>['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.contactdb.lists>['patch']>[0]
        options: Parameters<ReturnType<typeof client.contactdb.lists>['patch']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.contactdb.lists>['patch']>[0]
            options: Parameters<ReturnType<typeof client.contactdb.lists>['patch']>[1]
          }
        },
      ) => {
        const { data, error } = await client.contactdb.lists(params).patch(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetContactdbListsListIdRecipientsKey(
  params: Parameters<typeof client.contactdb.lists>[0],
  options: Parameters<ReturnType<typeof client.contactdb.lists>['recipients']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['contactdb', '/contactdb/lists/{list_id}/recipients', params, keyArgs] as const
}

export function useGetContactdbListsListIdRecipients<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.contactdb.lists>['recipients']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.contactdb.lists>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.contactdb.lists>['recipients']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<ReturnType<typeof client.contactdb.lists>['recipients']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetContactdbListsListIdRecipientsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.contactdb.lists>['recipients']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.contactdb.lists(params).recipients.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetContactdbListsListIdRecipients<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.contactdb.lists>['recipients']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.contactdb.lists>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.contactdb.lists>['recipients']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<ReturnType<typeof client.contactdb.lists>['recipients']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetContactdbListsListIdRecipientsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.contactdb.lists>['recipients']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.contactdb.lists(params).recipients.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostContactdbListsListIdRecipientsKey() {
  return ['contactdb', '/contactdb/lists/{list_id}/recipients', 'POST'] as const
}

export function usePostContactdbListsListIdRecipients<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.contactdb.lists>['recipients']['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.contactdb.lists>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.contactdb.lists>['recipients']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.contactdb.lists>['recipients']['post']>[0]
        options?: Parameters<ReturnType<typeof client.contactdb.lists>['recipients']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostContactdbListsListIdRecipientsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.contactdb.lists>['recipients']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.contactdb.lists>['recipients']['post']>[0]
        options?: Parameters<ReturnType<typeof client.contactdb.lists>['recipients']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.contactdb.lists>['recipients']['post']>[0]
            options?: Parameters<ReturnType<typeof client.contactdb.lists>['recipients']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.contactdb
          .lists(params)
          .recipients.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostContactdbListsListIdRecipientsRecipientIdKey() {
  return ['contactdb', '/contactdb/lists/{list_id}/recipients/{recipient_id}', 'POST'] as const
}

export function usePostContactdbListsListIdRecipientsRecipientId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.contactdb.lists>['recipients']>['post']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.contactdb.lists>[0],
  params2: Parameters<ReturnType<typeof client.contactdb.lists>['recipients']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.contactdb.lists>['recipients']>['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<ReturnType<typeof client.contactdb.lists>['recipients']>['post']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.contactdb.lists>['recipients']>['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostContactdbListsListIdRecipientsRecipientIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.contactdb.lists>['recipients']>['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<ReturnType<typeof client.contactdb.lists>['recipients']>['post']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.contactdb.lists>['recipients']>['post']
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
              ReturnType<ReturnType<typeof client.contactdb.lists>['recipients']>['post']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.contactdb.lists>['recipients']>['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.contactdb
          .lists(params)
          .recipients(params2)
          .post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteContactdbListsListIdRecipientsRecipientIdKey() {
  return ['contactdb', '/contactdb/lists/{list_id}/recipients/{recipient_id}', 'DELETE'] as const
}

export function useDeleteContactdbListsListIdRecipientsRecipientId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.contactdb.lists>['recipients']>['delete']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.contactdb.lists>[0],
  params2: Parameters<ReturnType<typeof client.contactdb.lists>['recipients']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.contactdb.lists>['recipients']>['delete']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<typeof client.contactdb.lists>['recipients']>['delete']
        >[0]
        options: Parameters<
          ReturnType<ReturnType<typeof client.contactdb.lists>['recipients']>['delete']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteContactdbListsListIdRecipientsRecipientIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.contactdb.lists>['recipients']>['delete']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<typeof client.contactdb.lists>['recipients']>['delete']
        >[0]
        options: Parameters<
          ReturnType<ReturnType<typeof client.contactdb.lists>['recipients']>['delete']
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
              ReturnType<ReturnType<typeof client.contactdb.lists>['recipients']>['delete']
            >[0]
            options: Parameters<
              ReturnType<ReturnType<typeof client.contactdb.lists>['recipients']>['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.contactdb
          .lists(params)
          .recipients(params2)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetContactdbRecipientsKey(
  options?: Parameters<typeof client.contactdb.recipients.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['contactdb', '/contactdb/recipients', keyArgs] as const
}

export function useGetContactdbRecipients<
  TError = Exclude<Awaited<ReturnType<typeof client.contactdb.recipients.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.contactdb.recipients.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.contactdb.recipients.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetContactdbRecipientsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.contactdb.recipients.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.contactdb.recipients.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetContactdbRecipients<
  TError = Exclude<Awaited<ReturnType<typeof client.contactdb.recipients.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.contactdb.recipients.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.contactdb.recipients.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetContactdbRecipientsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.contactdb.recipients.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.contactdb.recipients.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostContactdbRecipientsKey() {
  return ['contactdb', '/contactdb/recipients', 'POST'] as const
}

export function usePostContactdbRecipients<
  TError = Exclude<Awaited<ReturnType<typeof client.contactdb.recipients.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.contactdb.recipients.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.contactdb.recipients.post>[0]
      options?: Parameters<typeof client.contactdb.recipients.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostContactdbRecipientsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.contactdb.recipients.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.contactdb.recipients.post>[0]
        options?: Parameters<typeof client.contactdb.recipients.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.contactdb.recipients.post>[0]
            options?: Parameters<typeof client.contactdb.recipients.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.contactdb.recipients.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteContactdbRecipientsKey() {
  return ['contactdb', '/contactdb/recipients', 'DELETE'] as const
}

export function useDeleteContactdbRecipients<
  TError = Exclude<Awaited<ReturnType<typeof client.contactdb.recipients.delete>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.contactdb.recipients.delete>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.contactdb.recipients.delete>[0]
      options?: Parameters<typeof client.contactdb.recipients.delete>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteContactdbRecipientsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.contactdb.recipients.delete>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.contactdb.recipients.delete>[0]
        options?: Parameters<typeof client.contactdb.recipients.delete>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.contactdb.recipients.delete>[0]
            options?: Parameters<typeof client.contactdb.recipients.delete>[1]
          }
        },
      ) => {
        const { data, error } = await client.contactdb.recipients.delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPatchContactdbRecipientsKey() {
  return ['contactdb', '/contactdb/recipients', 'PATCH'] as const
}

export function usePatchContactdbRecipients<
  TError = Exclude<Awaited<ReturnType<typeof client.contactdb.recipients.patch>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.contactdb.recipients.patch>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.contactdb.recipients.patch>[0]
      options?: Parameters<typeof client.contactdb.recipients.patch>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPatchContactdbRecipientsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.contactdb.recipients.patch>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.contactdb.recipients.patch>[0]
        options?: Parameters<typeof client.contactdb.recipients.patch>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.contactdb.recipients.patch>[0]
            options?: Parameters<typeof client.contactdb.recipients.patch>[1]
          }
        },
      ) => {
        const { data, error } = await client.contactdb.recipients.patch(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetContactdbRecipientsBillableCountKey() {
  return ['contactdb', '/contactdb/recipients/billable_count'] as const
}

export function useGetContactdbRecipientsBillableCount<
  TError = Exclude<
    Awaited<ReturnType<typeof client.contactdb.recipients.billable_count.get>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.contactdb.recipients.billable_count.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.contactdb.recipients.billable_count.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetContactdbRecipientsBillableCountKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<typeof client.contactdb.recipients.billable_count.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.contactdb.recipients.billable_count.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetContactdbRecipientsBillableCount<
  TError = Exclude<
    Awaited<ReturnType<typeof client.contactdb.recipients.billable_count.get>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.contactdb.recipients.billable_count.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.contactdb.recipients.billable_count.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetContactdbRecipientsBillableCountKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<typeof client.contactdb.recipients.billable_count.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.contactdb.recipients.billable_count.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetContactdbRecipientsCountKey() {
  return ['contactdb', '/contactdb/recipients/count'] as const
}

export function useGetContactdbRecipientsCount<
  TError = Exclude<
    Awaited<ReturnType<typeof client.contactdb.recipients.count.get>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.contactdb.recipients.count.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.contactdb.recipients.count.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetContactdbRecipientsCountKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<typeof client.contactdb.recipients.count.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.contactdb.recipients.count.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetContactdbRecipientsCount<
  TError = Exclude<
    Awaited<ReturnType<typeof client.contactdb.recipients.count.get>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.contactdb.recipients.count.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.contactdb.recipients.count.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetContactdbRecipientsCountKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<typeof client.contactdb.recipients.count.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.contactdb.recipients.count.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetContactdbRecipientsSearchKey(
  options?: Parameters<typeof client.contactdb.recipients.search.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['contactdb', '/contactdb/recipients/search', keyArgs] as const
}

export function useGetContactdbRecipientsSearch<
  TError = Exclude<
    Awaited<ReturnType<typeof client.contactdb.recipients.search.get>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.contactdb.recipients.search.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.contactdb.recipients.search.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetContactdbRecipientsSearchKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<typeof client.contactdb.recipients.search.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.contactdb.recipients.search.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetContactdbRecipientsSearch<
  TError = Exclude<
    Awaited<ReturnType<typeof client.contactdb.recipients.search.get>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.contactdb.recipients.search.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.contactdb.recipients.search.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetContactdbRecipientsSearchKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<typeof client.contactdb.recipients.search.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.contactdb.recipients.search.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostContactdbRecipientsSearchKey() {
  return ['contactdb', '/contactdb/recipients/search', 'POST'] as const
}

export function usePostContactdbRecipientsSearch<
  TError = Exclude<
    Awaited<ReturnType<typeof client.contactdb.recipients.search.post>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.contactdb.recipients.search.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.contactdb.recipients.search.post>[0]
      options?: Parameters<typeof client.contactdb.recipients.search.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostContactdbRecipientsSearchKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.contactdb.recipients.search.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.contactdb.recipients.search.post>[0]
        options?: Parameters<typeof client.contactdb.recipients.search.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.contactdb.recipients.search.post>[0]
            options?: Parameters<typeof client.contactdb.recipients.search.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.contactdb.recipients.search.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetContactdbRecipientsRecipientIdKey(
  params: Parameters<typeof client.contactdb.recipients>[0],
) {
  return ['contactdb', '/contactdb/recipients/{recipient_id}', params] as const
}

export function useGetContactdbRecipientsRecipientId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.contactdb.recipients>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.contactdb.recipients>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.contactdb.recipients>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.contactdb.recipients>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetContactdbRecipientsRecipientIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.contactdb.recipients>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.contactdb.recipients(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetContactdbRecipientsRecipientId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.contactdb.recipients>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.contactdb.recipients>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.contactdb.recipients>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.contactdb.recipients>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetContactdbRecipientsRecipientIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.contactdb.recipients>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.contactdb.recipients(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getDeleteContactdbRecipientsRecipientIdKey() {
  return ['contactdb', '/contactdb/recipients/{recipient_id}', 'DELETE'] as const
}

export function useDeleteContactdbRecipientsRecipientId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.contactdb.recipients>['delete']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.contactdb.recipients>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.contactdb.recipients>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.contactdb.recipients>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.contactdb.recipients>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteContactdbRecipientsRecipientIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.contactdb.recipients>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.contactdb.recipients>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.contactdb.recipients>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.contactdb.recipients>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.contactdb.recipients>['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client.contactdb
          .recipients(params)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetContactdbRecipientsRecipientIdListsKey(
  params: Parameters<typeof client.contactdb.recipients>[0],
) {
  return ['contactdb', '/contactdb/recipients/{recipient_id}/lists', params] as const
}

export function useGetContactdbRecipientsRecipientIdLists<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.contactdb.recipients>['lists']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.contactdb.recipients>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.contactdb.recipients>['lists']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.contactdb.recipients>['lists']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetContactdbRecipientsRecipientIdListsKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.contactdb.recipients>['lists']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.contactdb.recipients(params).lists.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetContactdbRecipientsRecipientIdLists<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.contactdb.recipients>['lists']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.contactdb.recipients>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.contactdb.recipients>['lists']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.contactdb.recipients>['lists']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetContactdbRecipientsRecipientIdListsKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.contactdb.recipients>['lists']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.contactdb.recipients(params).lists.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetContactdbReservedFieldsKey() {
  return ['contactdb', '/contactdb/reserved_fields'] as const
}

export function useGetContactdbReservedFields<
  TError = Exclude<Awaited<ReturnType<typeof client.contactdb.reserved_fields.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.contactdb.reserved_fields.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.contactdb.reserved_fields.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetContactdbReservedFieldsKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<typeof client.contactdb.reserved_fields.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.contactdb.reserved_fields.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetContactdbReservedFields<
  TError = Exclude<Awaited<ReturnType<typeof client.contactdb.reserved_fields.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.contactdb.reserved_fields.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.contactdb.reserved_fields.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetContactdbReservedFieldsKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<typeof client.contactdb.reserved_fields.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.contactdb.reserved_fields.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetContactdbSegmentsKey() {
  return ['contactdb', '/contactdb/segments'] as const
}

export function useGetContactdbSegments<
  TError = Exclude<Awaited<ReturnType<typeof client.contactdb.segments.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.contactdb.segments.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.contactdb.segments.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetContactdbSegmentsKey() : customKey) : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.contactdb.segments.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.contactdb.segments.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetContactdbSegments<
  TError = Exclude<Awaited<ReturnType<typeof client.contactdb.segments.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.contactdb.segments.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.contactdb.segments.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetContactdbSegmentsKey() : customKey) : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.contactdb.segments.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.contactdb.segments.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostContactdbSegmentsKey() {
  return ['contactdb', '/contactdb/segments', 'POST'] as const
}

export function usePostContactdbSegments<
  TError = Exclude<Awaited<ReturnType<typeof client.contactdb.segments.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.contactdb.segments.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.contactdb.segments.post>[0]
      options?: Parameters<typeof client.contactdb.segments.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostContactdbSegmentsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.contactdb.segments.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.contactdb.segments.post>[0]
        options?: Parameters<typeof client.contactdb.segments.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.contactdb.segments.post>[0]
            options?: Parameters<typeof client.contactdb.segments.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.contactdb.segments.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetContactdbSegmentsSegmentIdKey(
  params: Parameters<typeof client.contactdb.segments>[0],
  options: Parameters<ReturnType<typeof client.contactdb.segments>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['contactdb', '/contactdb/segments/{segment_id}', params, keyArgs] as const
}

export function useGetContactdbSegmentsSegmentId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.contactdb.segments>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.contactdb.segments>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.contactdb.segments>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<ReturnType<typeof client.contactdb.segments>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetContactdbSegmentsSegmentIdKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.contactdb.segments>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.contactdb.segments(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetContactdbSegmentsSegmentId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.contactdb.segments>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.contactdb.segments>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.contactdb.segments>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<ReturnType<typeof client.contactdb.segments>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetContactdbSegmentsSegmentIdKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.contactdb.segments>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.contactdb.segments(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getDeleteContactdbSegmentsSegmentIdKey() {
  return ['contactdb', '/contactdb/segments/{segment_id}', 'DELETE'] as const
}

export function useDeleteContactdbSegmentsSegmentId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.contactdb.segments>['delete']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.contactdb.segments>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.contactdb.segments>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.contactdb.segments>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.contactdb.segments>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteContactdbSegmentsSegmentIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.contactdb.segments>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.contactdb.segments>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.contactdb.segments>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.contactdb.segments>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.contactdb.segments>['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client.contactdb
          .segments(params)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPatchContactdbSegmentsSegmentIdKey() {
  return ['contactdb', '/contactdb/segments/{segment_id}', 'PATCH'] as const
}

export function usePatchContactdbSegmentsSegmentId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.contactdb.segments>['patch']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.contactdb.segments>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.contactdb.segments>['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.contactdb.segments>['patch']>[0]
        options?: Parameters<ReturnType<typeof client.contactdb.segments>['patch']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPatchContactdbSegmentsSegmentIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.contactdb.segments>['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.contactdb.segments>['patch']>[0]
        options?: Parameters<ReturnType<typeof client.contactdb.segments>['patch']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.contactdb.segments>['patch']>[0]
            options?: Parameters<ReturnType<typeof client.contactdb.segments>['patch']>[1]
          }
        },
      ) => {
        const { data, error } = await client.contactdb.segments(params).patch(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetContactdbSegmentsSegmentIdRecipientsKey(
  params: Parameters<typeof client.contactdb.segments>[0],
  options?: Parameters<ReturnType<typeof client.contactdb.segments>['recipients']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['contactdb', '/contactdb/segments/{segment_id}/recipients', params, keyArgs] as const
}

export function useGetContactdbSegmentsSegmentIdRecipients<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.contactdb.segments>['recipients']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.contactdb.segments>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.contactdb.segments>['recipients']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.contactdb.segments>['recipients']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetContactdbSegmentsSegmentIdRecipientsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.contactdb.segments>['recipients']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.contactdb
          .segments(params)
          .recipients.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetContactdbSegmentsSegmentIdRecipients<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.contactdb.segments>['recipients']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.contactdb.segments>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.contactdb.segments>['recipients']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.contactdb.segments>['recipients']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetContactdbSegmentsSegmentIdRecipientsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.contactdb.segments>['recipients']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.contactdb
          .segments(params)
          .recipients.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetContactdbStatusKey() {
  return ['contactdb', '/contactdb/status'] as const
}

export function useGetContactdbStatus<
  TError = Exclude<Awaited<ReturnType<typeof client.contactdb.status.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.contactdb.status.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.contactdb.status.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetContactdbStatusKey() : customKey) : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.contactdb.status.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.contactdb.status.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetContactdbStatus<
  TError = Exclude<Awaited<ReturnType<typeof client.contactdb.status.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.contactdb.status.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.contactdb.status.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetContactdbStatusKey() : customKey) : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.contactdb.status.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.contactdb.status.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetDesignsKey(options?: Parameters<typeof client.designs.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['designs', '/designs', keyArgs] as const
}

export function useGetDesigns<
  TError = Exclude<Awaited<ReturnType<typeof client.designs.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.designs.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.designs.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetDesignsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.designs.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.designs.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetDesigns<
  TError = Exclude<Awaited<ReturnType<typeof client.designs.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.designs.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.designs.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetDesignsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.designs.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.designs.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostDesignsKey() {
  return ['designs', '/designs', 'POST'] as const
}

export function usePostDesigns<
  TError = Exclude<Awaited<ReturnType<typeof client.designs.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.designs.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.designs.post>[0]
      options?: Parameters<typeof client.designs.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostDesignsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.designs.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.designs.post>[0]
        options?: Parameters<typeof client.designs.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.designs.post>[0]
            options?: Parameters<typeof client.designs.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.designs.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetDesignsPreBuiltsKey(
  options?: Parameters<(typeof client.designs)['pre-builts']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['designs', '/designs/pre-builts', keyArgs] as const
}

export function useGetDesignsPreBuilts<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.designs)['pre-builts']['get']>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.designs)['pre-builts']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client.designs)['pre-builts']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetDesignsPreBuiltsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<(typeof client.designs)['pre-builts']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.designs['pre-builts'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetDesignsPreBuilts<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.designs)['pre-builts']['get']>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.designs)['pre-builts']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client.designs)['pre-builts']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetDesignsPreBuiltsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<(typeof client.designs)['pre-builts']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.designs['pre-builts'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetDesignsPreBuiltsIdKey(
  params: Parameters<(typeof client.designs)['pre-builts']>[0],
) {
  return ['designs', '/designs/pre-builts/{id}', params] as const
}

export function useGetDesignsPreBuiltsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.designs)['pre-builts']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.designs)['pre-builts']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.designs)['pre-builts']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<(typeof client.designs)['pre-builts']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetDesignsPreBuiltsIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.designs)['pre-builts']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.designs['pre-builts'](params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetDesignsPreBuiltsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.designs)['pre-builts']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.designs)['pre-builts']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.designs)['pre-builts']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<(typeof client.designs)['pre-builts']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetDesignsPreBuiltsIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.designs)['pre-builts']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.designs['pre-builts'](params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostDesignsPreBuiltsIdKey() {
  return ['designs', '/designs/pre-builts/{id}', 'POST'] as const
}

export function usePostDesignsPreBuiltsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.designs)['pre-builts']>['post']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.designs)['pre-builts']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.designs)['pre-builts']>['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<(typeof client.designs)['pre-builts']>['post']>[0]
        options?: Parameters<ReturnType<(typeof client.designs)['pre-builts']>['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostDesignsPreBuiltsIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.designs)['pre-builts']>['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<(typeof client.designs)['pre-builts']>['post']>[0]
        options?: Parameters<ReturnType<(typeof client.designs)['pre-builts']>['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<(typeof client.designs)['pre-builts']>['post']>[0]
            options?: Parameters<ReturnType<(typeof client.designs)['pre-builts']>['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.designs['pre-builts'](params).post(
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

export function getGetDesignsIdKey(params: Parameters<typeof client.designs>[0]) {
  return ['designs', '/designs/{id}', params] as const
}

export function useGetDesignsId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.designs>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.designs>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.designs>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.designs>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetDesignsIdKey(params) : customKey) : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.designs>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.designs(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetDesignsId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.designs>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.designs>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.designs>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.designs>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetDesignsIdKey(params) : customKey) : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.designs>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.designs(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostDesignsIdKey() {
  return ['designs', '/designs/{id}', 'POST'] as const
}

export function usePostDesignsId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.designs>['post']>>['error'], null>,
>(
  params: Parameters<typeof client.designs>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.designs>['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.designs>['post']>[0]
        options?: Parameters<ReturnType<typeof client.designs>['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostDesignsIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.designs>['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.designs>['post']>[0]
        options?: Parameters<ReturnType<typeof client.designs>['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.designs>['post']>[0]
            options?: Parameters<ReturnType<typeof client.designs>['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.designs(params).post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteDesignsIdKey() {
  return ['designs', '/designs/{id}', 'DELETE'] as const
}

export function useDeleteDesignsId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.designs>['delete']>>['error'], null>,
>(
  params: Parameters<typeof client.designs>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.designs>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.designs>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.designs>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteDesignsIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.designs>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.designs>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.designs>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.designs>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.designs>['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client.designs(params).delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPatchDesignsIdKey() {
  return ['designs', '/designs/{id}', 'PATCH'] as const
}

export function usePatchDesignsId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.designs>['patch']>>['error'], null>,
>(
  params: Parameters<typeof client.designs>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.designs>['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.designs>['patch']>[0]
        options?: Parameters<ReturnType<typeof client.designs>['patch']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPatchDesignsIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.designs>['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.designs>['patch']>[0]
        options?: Parameters<ReturnType<typeof client.designs>['patch']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.designs>['patch']>[0]
            options?: Parameters<ReturnType<typeof client.designs>['patch']>[1]
          }
        },
      ) => {
        const { data, error } = await client.designs(params).patch(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetDevicesStatsKey(options: Parameters<typeof client.devices.stats.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['devices', '/devices/stats', keyArgs] as const
}

export function useGetDevicesStats<
  TError = Exclude<Awaited<ReturnType<typeof client.devices.stats.get>>['error'], null>,
>(options: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.devices.stats.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.devices.stats.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetDevicesStatsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.devices.stats.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.devices.stats.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetDevicesStats<
  TError = Exclude<Awaited<ReturnType<typeof client.devices.stats.get>>['error'], null>,
>(options: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.devices.stats.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.devices.stats.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetDevicesStatsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.devices.stats.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.devices.stats.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetGeoStatsKey(options: Parameters<typeof client.geo.stats.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['geo', '/geo/stats', keyArgs] as const
}

export function useGetGeoStats<
  TError = Exclude<Awaited<ReturnType<typeof client.geo.stats.get>>['error'], null>,
>(options: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.geo.stats.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.geo.stats.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetGeoStatsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.geo.stats.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.geo.stats.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetGeoStats<
  TError = Exclude<Awaited<ReturnType<typeof client.geo.stats.get>>['error'], null>,
>(options: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.geo.stats.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.geo.stats.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetGeoStatsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.geo.stats.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.geo.stats.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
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

export function getGetIpsAssignedKey() {
  return ['ips', '/ips/assigned'] as const
}

export function useGetIpsAssigned<
  TError = Exclude<Awaited<ReturnType<typeof client.ips.assigned.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.ips.assigned.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.ips.assigned.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetIpsAssignedKey() : customKey) : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.ips.assigned.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.ips.assigned.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetIpsAssigned<
  TError = Exclude<Awaited<ReturnType<typeof client.ips.assigned.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.ips.assigned.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.ips.assigned.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetIpsAssignedKey() : customKey) : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.ips.assigned.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.ips.assigned.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetIpsPoolsKey() {
  return ['ips', '/ips/pools'] as const
}

export function useGetIpsPools<
  TError = Exclude<Awaited<ReturnType<typeof client.ips.pools.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.ips.pools.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.ips.pools.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetIpsPoolsKey() : customKey) : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.ips.pools.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.ips.pools.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetIpsPools<
  TError = Exclude<Awaited<ReturnType<typeof client.ips.pools.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.ips.pools.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.ips.pools.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetIpsPoolsKey() : customKey) : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.ips.pools.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.ips.pools.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostIpsPoolsKey() {
  return ['ips', '/ips/pools', 'POST'] as const
}

export function usePostIpsPools<
  TError = Exclude<Awaited<ReturnType<typeof client.ips.pools.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.ips.pools.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.ips.pools.post>[0]
      options?: Parameters<typeof client.ips.pools.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostIpsPoolsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.ips.pools.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.ips.pools.post>[0]
        options?: Parameters<typeof client.ips.pools.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.ips.pools.post>[0]
            options?: Parameters<typeof client.ips.pools.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.ips.pools.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetIpsPoolsPoolNameKey(params: Parameters<typeof client.ips.pools>[0]) {
  return ['ips', '/ips/pools/{pool_name}', params] as const
}

export function useGetIpsPoolsPoolName<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.ips.pools>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.ips.pools>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.ips.pools>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.ips.pools>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetIpsPoolsPoolNameKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.ips.pools>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.ips.pools(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetIpsPoolsPoolName<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.ips.pools>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.ips.pools>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.ips.pools>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.ips.pools>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetIpsPoolsPoolNameKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.ips.pools>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.ips.pools(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutIpsPoolsPoolNameKey() {
  return ['ips', '/ips/pools/{pool_name}', 'PUT'] as const
}

export function usePutIpsPoolsPoolName<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.ips.pools>['put']>>['error'], null>,
>(
  params: Parameters<typeof client.ips.pools>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.ips.pools>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.ips.pools>['put']>[0]
        options?: Parameters<ReturnType<typeof client.ips.pools>['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutIpsPoolsPoolNameKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.ips.pools>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.ips.pools>['put']>[0]
        options?: Parameters<ReturnType<typeof client.ips.pools>['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.ips.pools>['put']>[0]
            options?: Parameters<ReturnType<typeof client.ips.pools>['put']>[1]
          }
        },
      ) => {
        const { data, error } = await client.ips.pools(params).put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteIpsPoolsPoolNameKey() {
  return ['ips', '/ips/pools/{pool_name}', 'DELETE'] as const
}

export function useDeleteIpsPoolsPoolName<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.ips.pools>['delete']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.ips.pools>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.ips.pools>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.ips.pools>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.ips.pools>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteIpsPoolsPoolNameKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.ips.pools>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.ips.pools>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.ips.pools>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.ips.pools>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.ips.pools>['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client.ips.pools(params).delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostIpsPoolsPoolNameIpsKey() {
  return ['ips', '/ips/pools/{pool_name}/ips', 'POST'] as const
}

export function usePostIpsPoolsPoolNameIps<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.ips.pools>['ips']['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.ips.pools>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.ips.pools>['ips']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.ips.pools>['ips']['post']>[0]
        options?: Parameters<ReturnType<typeof client.ips.pools>['ips']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostIpsPoolsPoolNameIpsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.ips.pools>['ips']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.ips.pools>['ips']['post']>[0]
        options?: Parameters<ReturnType<typeof client.ips.pools>['ips']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.ips.pools>['ips']['post']>[0]
            options?: Parameters<ReturnType<typeof client.ips.pools>['ips']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.ips.pools(params).ips.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteIpsPoolsPoolNameIpsIpKey() {
  return ['ips', '/ips/pools/{pool_name}/ips/{ip}', 'DELETE'] as const
}

export function useDeleteIpsPoolsPoolNameIpsIp<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.ips.pools>['ips']>['delete']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.ips.pools>[0],
  params2: Parameters<ReturnType<typeof client.ips.pools>['ips']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.ips.pools>['ips']>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<ReturnType<typeof client.ips.pools>['ips']>['delete']>[0]
        options?: Parameters<ReturnType<ReturnType<typeof client.ips.pools>['ips']>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteIpsPoolsPoolNameIpsIpKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.ips.pools>['ips']>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<ReturnType<typeof client.ips.pools>['ips']>['delete']>[0]
        options?: Parameters<ReturnType<ReturnType<typeof client.ips.pools>['ips']>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<ReturnType<typeof client.ips.pools>['ips']>['delete']>[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.ips.pools>['ips']>['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.ips
          .pools(params)
          .ips(params2)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetIpsRemainingKey() {
  return ['ips', '/ips/remaining'] as const
}

export function useGetIpsRemaining<
  TError = Exclude<Awaited<ReturnType<typeof client.ips.remaining.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.ips.remaining.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.ips.remaining.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetIpsRemainingKey() : customKey) : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.ips.remaining.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.ips.remaining.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetIpsRemaining<
  TError = Exclude<Awaited<ReturnType<typeof client.ips.remaining.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.ips.remaining.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.ips.remaining.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetIpsRemainingKey() : customKey) : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.ips.remaining.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.ips.remaining.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetIpsWarmupKey() {
  return ['ips', '/ips/warmup'] as const
}

export function useGetIpsWarmup<
  TError = Exclude<Awaited<ReturnType<typeof client.ips.warmup.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.ips.warmup.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.ips.warmup.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetIpsWarmupKey() : customKey) : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.ips.warmup.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.ips.warmup.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetIpsWarmup<
  TError = Exclude<Awaited<ReturnType<typeof client.ips.warmup.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.ips.warmup.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.ips.warmup.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetIpsWarmupKey() : customKey) : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.ips.warmup.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.ips.warmup.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostIpsWarmupKey() {
  return ['ips', '/ips/warmup', 'POST'] as const
}

export function usePostIpsWarmup<
  TError = Exclude<Awaited<ReturnType<typeof client.ips.warmup.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.ips.warmup.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.ips.warmup.post>[0]
      options?: Parameters<typeof client.ips.warmup.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostIpsWarmupKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.ips.warmup.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.ips.warmup.post>[0]
        options?: Parameters<typeof client.ips.warmup.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.ips.warmup.post>[0]
            options?: Parameters<typeof client.ips.warmup.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.ips.warmup.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetIpsWarmupIpAddressKey(params: Parameters<typeof client.ips.warmup>[0]) {
  return ['ips', '/ips/warmup/{ip_address}', params] as const
}

export function useGetIpsWarmupIpAddress<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.ips.warmup>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.ips.warmup>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.ips.warmup>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.ips.warmup>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetIpsWarmupIpAddressKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.ips.warmup>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.ips.warmup(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetIpsWarmupIpAddress<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.ips.warmup>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.ips.warmup>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.ips.warmup>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.ips.warmup>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetIpsWarmupIpAddressKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.ips.warmup>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.ips.warmup(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getDeleteIpsWarmupIpAddressKey() {
  return ['ips', '/ips/warmup/{ip_address}', 'DELETE'] as const
}

export function useDeleteIpsWarmupIpAddress<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.ips.warmup>['delete']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.ips.warmup>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.ips.warmup>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.ips.warmup>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.ips.warmup>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteIpsWarmupIpAddressKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.ips.warmup>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.ips.warmup>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.ips.warmup>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.ips.warmup>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.ips.warmup>['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client.ips.warmup(params).delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetIpsIpAddressKey(params: Parameters<typeof client.ips>[0]) {
  return ['ips', '/ips/{ip_address}', params] as const
}

export function useGetIpsIpAddress<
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
    enabled !== false ? (customKey === undefined ? getGetIpsIpAddressKey(params) : customKey) : null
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

export function useImmutableGetIpsIpAddress<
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
    enabled !== false ? (customKey === undefined ? getGetIpsIpAddressKey(params) : customKey) : null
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

export function getPostMailBatchKey() {
  return ['mail', '/mail/batch', 'POST'] as const
}

export function usePostMailBatch<
  TError = Exclude<Awaited<ReturnType<typeof client.mail.batch.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.mail.batch.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body?: Parameters<typeof client.mail.batch.post>[0]
      options?: Parameters<typeof client.mail.batch.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostMailBatchKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.mail.batch.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body?: Parameters<typeof client.mail.batch.post>[0]
        options?: Parameters<typeof client.mail.batch.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<typeof client.mail.batch.post>[0]
            options?: Parameters<typeof client.mail.batch.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.mail.batch.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetMailBatchBatchIdKey(params: Parameters<typeof client.mail.batch>[0]) {
  return ['mail', '/mail/batch/{batch_id}', params] as const
}

export function useGetMailBatchBatchId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.mail.batch>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.mail.batch>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.mail.batch>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.mail.batch>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetMailBatchBatchIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.mail.batch>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.mail.batch(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetMailBatchBatchId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.mail.batch>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.mail.batch>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.mail.batch>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.mail.batch>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetMailBatchBatchIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.mail.batch>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.mail.batch(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostMailSendKey() {
  return ['mail', '/mail/send', 'POST'] as const
}

export function usePostMailSend<
  TError = Exclude<Awaited<ReturnType<typeof client.mail.send.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.mail.send.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.mail.send.post>[0]
      options?: Parameters<typeof client.mail.send.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostMailSendKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.mail.send.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.mail.send.post>[0]
        options?: Parameters<typeof client.mail.send.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.mail.send.post>[0]
            options?: Parameters<typeof client.mail.send.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.mail.send.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetMailSettingsKey(options?: Parameters<typeof client.mail_settings.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['mail_settings', '/mail_settings', keyArgs] as const
}

export function useGetMailSettings<
  TError = Exclude<Awaited<ReturnType<typeof client.mail_settings.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.mail_settings.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.mail_settings.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetMailSettingsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.mail_settings.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.mail_settings.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetMailSettings<
  TError = Exclude<Awaited<ReturnType<typeof client.mail_settings.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.mail_settings.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.mail_settings.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetMailSettingsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.mail_settings.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.mail_settings.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetMailSettingsAddressWhitelistKey() {
  return ['mail_settings', '/mail_settings/address_whitelist'] as const
}

export function useGetMailSettingsAddressWhitelist<
  TError = Exclude<
    Awaited<ReturnType<typeof client.mail_settings.address_whitelist.get>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.mail_settings.address_whitelist.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.mail_settings.address_whitelist.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetMailSettingsAddressWhitelistKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<typeof client.mail_settings.address_whitelist.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.mail_settings.address_whitelist.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetMailSettingsAddressWhitelist<
  TError = Exclude<
    Awaited<ReturnType<typeof client.mail_settings.address_whitelist.get>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.mail_settings.address_whitelist.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.mail_settings.address_whitelist.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetMailSettingsAddressWhitelistKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<typeof client.mail_settings.address_whitelist.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.mail_settings.address_whitelist.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPatchMailSettingsAddressWhitelistKey() {
  return ['mail_settings', '/mail_settings/address_whitelist', 'PATCH'] as const
}

export function usePatchMailSettingsAddressWhitelist<
  TError = Exclude<
    Awaited<ReturnType<typeof client.mail_settings.address_whitelist.patch>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.mail_settings.address_whitelist.patch>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.mail_settings.address_whitelist.patch>[0]
      options?: Parameters<typeof client.mail_settings.address_whitelist.patch>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPatchMailSettingsAddressWhitelistKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.mail_settings.address_whitelist.patch>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.mail_settings.address_whitelist.patch>[0]
        options?: Parameters<typeof client.mail_settings.address_whitelist.patch>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.mail_settings.address_whitelist.patch>[0]
            options?: Parameters<typeof client.mail_settings.address_whitelist.patch>[1]
          }
        },
      ) => {
        const { data, error } = await client.mail_settings.address_whitelist.patch(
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

export function getGetMailSettingsBouncePurgeKey() {
  return ['mail_settings', '/mail_settings/bounce_purge'] as const
}

export function useGetMailSettingsBouncePurge<
  TError = Exclude<
    Awaited<ReturnType<typeof client.mail_settings.bounce_purge.get>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.mail_settings.bounce_purge.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.mail_settings.bounce_purge.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetMailSettingsBouncePurgeKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<typeof client.mail_settings.bounce_purge.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.mail_settings.bounce_purge.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetMailSettingsBouncePurge<
  TError = Exclude<
    Awaited<ReturnType<typeof client.mail_settings.bounce_purge.get>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.mail_settings.bounce_purge.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.mail_settings.bounce_purge.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetMailSettingsBouncePurgeKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<typeof client.mail_settings.bounce_purge.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.mail_settings.bounce_purge.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPatchMailSettingsBouncePurgeKey() {
  return ['mail_settings', '/mail_settings/bounce_purge', 'PATCH'] as const
}

export function usePatchMailSettingsBouncePurge<
  TError = Exclude<
    Awaited<ReturnType<typeof client.mail_settings.bounce_purge.patch>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.mail_settings.bounce_purge.patch>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.mail_settings.bounce_purge.patch>[0]
      options?: Parameters<typeof client.mail_settings.bounce_purge.patch>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPatchMailSettingsBouncePurgeKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.mail_settings.bounce_purge.patch>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.mail_settings.bounce_purge.patch>[0]
        options?: Parameters<typeof client.mail_settings.bounce_purge.patch>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.mail_settings.bounce_purge.patch>[0]
            options?: Parameters<typeof client.mail_settings.bounce_purge.patch>[1]
          }
        },
      ) => {
        const { data, error } = await client.mail_settings.bounce_purge.patch(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetMailSettingsFooterKey() {
  return ['mail_settings', '/mail_settings/footer'] as const
}

export function useGetMailSettingsFooter<
  TError = Exclude<Awaited<ReturnType<typeof client.mail_settings.footer.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.mail_settings.footer.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.mail_settings.footer.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetMailSettingsFooterKey() : customKey) : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.mail_settings.footer.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.mail_settings.footer.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetMailSettingsFooter<
  TError = Exclude<Awaited<ReturnType<typeof client.mail_settings.footer.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.mail_settings.footer.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.mail_settings.footer.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetMailSettingsFooterKey() : customKey) : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.mail_settings.footer.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.mail_settings.footer.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPatchMailSettingsFooterKey() {
  return ['mail_settings', '/mail_settings/footer', 'PATCH'] as const
}

export function usePatchMailSettingsFooter<
  TError = Exclude<Awaited<ReturnType<typeof client.mail_settings.footer.patch>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.mail_settings.footer.patch>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.mail_settings.footer.patch>[0]
      options?: Parameters<typeof client.mail_settings.footer.patch>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPatchMailSettingsFooterKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.mail_settings.footer.patch>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.mail_settings.footer.patch>[0]
        options?: Parameters<typeof client.mail_settings.footer.patch>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.mail_settings.footer.patch>[0]
            options?: Parameters<typeof client.mail_settings.footer.patch>[1]
          }
        },
      ) => {
        const { data, error } = await client.mail_settings.footer.patch(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetMailSettingsForwardBounceKey() {
  return ['mail_settings', '/mail_settings/forward_bounce'] as const
}

export function useGetMailSettingsForwardBounce<
  TError = Exclude<
    Awaited<ReturnType<typeof client.mail_settings.forward_bounce.get>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.mail_settings.forward_bounce.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.mail_settings.forward_bounce.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetMailSettingsForwardBounceKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<typeof client.mail_settings.forward_bounce.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.mail_settings.forward_bounce.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetMailSettingsForwardBounce<
  TError = Exclude<
    Awaited<ReturnType<typeof client.mail_settings.forward_bounce.get>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.mail_settings.forward_bounce.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.mail_settings.forward_bounce.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetMailSettingsForwardBounceKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<typeof client.mail_settings.forward_bounce.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.mail_settings.forward_bounce.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPatchMailSettingsForwardBounceKey() {
  return ['mail_settings', '/mail_settings/forward_bounce', 'PATCH'] as const
}

export function usePatchMailSettingsForwardBounce<
  TError = Exclude<
    Awaited<ReturnType<typeof client.mail_settings.forward_bounce.patch>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.mail_settings.forward_bounce.patch>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.mail_settings.forward_bounce.patch>[0]
      options?: Parameters<typeof client.mail_settings.forward_bounce.patch>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPatchMailSettingsForwardBounceKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.mail_settings.forward_bounce.patch>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.mail_settings.forward_bounce.patch>[0]
        options?: Parameters<typeof client.mail_settings.forward_bounce.patch>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.mail_settings.forward_bounce.patch>[0]
            options?: Parameters<typeof client.mail_settings.forward_bounce.patch>[1]
          }
        },
      ) => {
        const { data, error } = await client.mail_settings.forward_bounce.patch(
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

export function getGetMailSettingsForwardSpamKey() {
  return ['mail_settings', '/mail_settings/forward_spam'] as const
}

export function useGetMailSettingsForwardSpam<
  TError = Exclude<
    Awaited<ReturnType<typeof client.mail_settings.forward_spam.get>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.mail_settings.forward_spam.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.mail_settings.forward_spam.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetMailSettingsForwardSpamKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<typeof client.mail_settings.forward_spam.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.mail_settings.forward_spam.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetMailSettingsForwardSpam<
  TError = Exclude<
    Awaited<ReturnType<typeof client.mail_settings.forward_spam.get>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.mail_settings.forward_spam.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.mail_settings.forward_spam.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetMailSettingsForwardSpamKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<typeof client.mail_settings.forward_spam.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.mail_settings.forward_spam.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPatchMailSettingsForwardSpamKey() {
  return ['mail_settings', '/mail_settings/forward_spam', 'PATCH'] as const
}

export function usePatchMailSettingsForwardSpam<
  TError = Exclude<
    Awaited<ReturnType<typeof client.mail_settings.forward_spam.patch>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.mail_settings.forward_spam.patch>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.mail_settings.forward_spam.patch>[0]
      options?: Parameters<typeof client.mail_settings.forward_spam.patch>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPatchMailSettingsForwardSpamKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.mail_settings.forward_spam.patch>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.mail_settings.forward_spam.patch>[0]
        options?: Parameters<typeof client.mail_settings.forward_spam.patch>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.mail_settings.forward_spam.patch>[0]
            options?: Parameters<typeof client.mail_settings.forward_spam.patch>[1]
          }
        },
      ) => {
        const { data, error } = await client.mail_settings.forward_spam.patch(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetMailSettingsTemplateKey() {
  return ['mail_settings', '/mail_settings/template'] as const
}

export function useGetMailSettingsTemplate<
  TError = Exclude<Awaited<ReturnType<typeof client.mail_settings.template.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.mail_settings.template.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.mail_settings.template.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetMailSettingsTemplateKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<typeof client.mail_settings.template.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.mail_settings.template.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetMailSettingsTemplate<
  TError = Exclude<Awaited<ReturnType<typeof client.mail_settings.template.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.mail_settings.template.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.mail_settings.template.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetMailSettingsTemplateKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<typeof client.mail_settings.template.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.mail_settings.template.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPatchMailSettingsTemplateKey() {
  return ['mail_settings', '/mail_settings/template', 'PATCH'] as const
}

export function usePatchMailSettingsTemplate<
  TError = Exclude<Awaited<ReturnType<typeof client.mail_settings.template.patch>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.mail_settings.template.patch>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.mail_settings.template.patch>[0]
      options?: Parameters<typeof client.mail_settings.template.patch>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPatchMailSettingsTemplateKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.mail_settings.template.patch>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.mail_settings.template.patch>[0]
        options?: Parameters<typeof client.mail_settings.template.patch>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.mail_settings.template.patch>[0]
            options?: Parameters<typeof client.mail_settings.template.patch>[1]
          }
        },
      ) => {
        const { data, error } = await client.mail_settings.template.patch(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetMailboxProvidersStatsKey(
  options: Parameters<typeof client.mailbox_providers.stats.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['mailbox_providers', '/mailbox_providers/stats', keyArgs] as const
}

export function useGetMailboxProvidersStats<
  TError = Exclude<Awaited<ReturnType<typeof client.mailbox_providers.stats.get>>['error'], null>,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.mailbox_providers.stats.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.mailbox_providers.stats.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetMailboxProvidersStatsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<typeof client.mailbox_providers.stats.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.mailbox_providers.stats.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetMailboxProvidersStats<
  TError = Exclude<Awaited<ReturnType<typeof client.mailbox_providers.stats.get>>['error'], null>,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.mailbox_providers.stats.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.mailbox_providers.stats.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetMailboxProvidersStatsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<typeof client.mailbox_providers.stats.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.mailbox_providers.stats.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetMarketingContactsKey() {
  return ['marketing', '/marketing/contacts'] as const
}

export function useGetMarketingContacts<
  TError = Exclude<Awaited<ReturnType<typeof client.marketing.contacts.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.marketing.contacts.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.marketing.contacts.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetMarketingContactsKey() : customKey) : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.marketing.contacts.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.marketing.contacts.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetMarketingContacts<
  TError = Exclude<Awaited<ReturnType<typeof client.marketing.contacts.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.marketing.contacts.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.marketing.contacts.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetMarketingContactsKey() : customKey) : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.marketing.contacts.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.marketing.contacts.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutMarketingContactsKey() {
  return ['marketing', '/marketing/contacts', 'PUT'] as const
}

export function usePutMarketingContacts<
  TError = Exclude<Awaited<ReturnType<typeof client.marketing.contacts.put>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.marketing.contacts.put>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.marketing.contacts.put>[0]
      options?: Parameters<typeof client.marketing.contacts.put>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutMarketingContactsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.marketing.contacts.put>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.marketing.contacts.put>[0]
        options?: Parameters<typeof client.marketing.contacts.put>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.marketing.contacts.put>[0]
            options?: Parameters<typeof client.marketing.contacts.put>[1]
          }
        },
      ) => {
        const { data, error } = await client.marketing.contacts.put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteMarketingContactsKey() {
  return ['marketing', '/marketing/contacts', 'DELETE'] as const
}

export function useDeleteMarketingContacts<
  TError = Exclude<Awaited<ReturnType<typeof client.marketing.contacts.delete>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.marketing.contacts.delete>>, { error: null }>['data'],
    TError,
    Key,
    {
      body?: Parameters<typeof client.marketing.contacts.delete>[0]
      options?: Parameters<typeof client.marketing.contacts.delete>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteMarketingContactsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.marketing.contacts.delete>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<typeof client.marketing.contacts.delete>[0]
        options?: Parameters<typeof client.marketing.contacts.delete>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<typeof client.marketing.contacts.delete>[0]
            options?: Parameters<typeof client.marketing.contacts.delete>[1]
          }
        },
      ) => {
        const { data, error } = await client.marketing.contacts.delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostMarketingContactsBatchKey() {
  return ['marketing', '/marketing/contacts/batch', 'POST'] as const
}

export function usePostMarketingContactsBatch<
  TError = Exclude<Awaited<ReturnType<typeof client.marketing.contacts.batch.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.marketing.contacts.batch.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.marketing.contacts.batch.post>[0]
      options?: Parameters<typeof client.marketing.contacts.batch.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostMarketingContactsBatchKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.marketing.contacts.batch.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.marketing.contacts.batch.post>[0]
        options?: Parameters<typeof client.marketing.contacts.batch.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.marketing.contacts.batch.post>[0]
            options?: Parameters<typeof client.marketing.contacts.batch.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.marketing.contacts.batch.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetMarketingContactsCountKey() {
  return ['marketing', '/marketing/contacts/count'] as const
}

export function useGetMarketingContactsCount<
  TError = Exclude<Awaited<ReturnType<typeof client.marketing.contacts.count.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.marketing.contacts.count.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.marketing.contacts.count.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetMarketingContactsCountKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<typeof client.marketing.contacts.count.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.marketing.contacts.count.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetMarketingContactsCount<
  TError = Exclude<Awaited<ReturnType<typeof client.marketing.contacts.count.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.marketing.contacts.count.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.marketing.contacts.count.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetMarketingContactsCountKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<typeof client.marketing.contacts.count.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.marketing.contacts.count.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetMarketingContactsExportsKey() {
  return ['marketing', '/marketing/contacts/exports'] as const
}

export function useGetMarketingContactsExports<
  TError = Exclude<
    Awaited<ReturnType<typeof client.marketing.contacts.exports.get>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.marketing.contacts.exports.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.marketing.contacts.exports.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetMarketingContactsExportsKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<typeof client.marketing.contacts.exports.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.marketing.contacts.exports.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetMarketingContactsExports<
  TError = Exclude<
    Awaited<ReturnType<typeof client.marketing.contacts.exports.get>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.marketing.contacts.exports.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.marketing.contacts.exports.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetMarketingContactsExportsKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<typeof client.marketing.contacts.exports.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.marketing.contacts.exports.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostMarketingContactsExportsKey() {
  return ['marketing', '/marketing/contacts/exports', 'POST'] as const
}

export function usePostMarketingContactsExports<
  TError = Exclude<
    Awaited<ReturnType<typeof client.marketing.contacts.exports.post>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.marketing.contacts.exports.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.marketing.contacts.exports.post>[0]
      options?: Parameters<typeof client.marketing.contacts.exports.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostMarketingContactsExportsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.marketing.contacts.exports.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.marketing.contacts.exports.post>[0]
        options?: Parameters<typeof client.marketing.contacts.exports.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.marketing.contacts.exports.post>[0]
            options?: Parameters<typeof client.marketing.contacts.exports.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.marketing.contacts.exports.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetMarketingContactsExportsIdKey(
  params: Parameters<typeof client.marketing.contacts.exports>[0],
) {
  return ['marketing', '/marketing/contacts/exports/{id}', params] as const
}

export function useGetMarketingContactsExportsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.marketing.contacts.exports>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.marketing.contacts.exports>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.marketing.contacts.exports>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.marketing.contacts.exports>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetMarketingContactsExportsIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.marketing.contacts.exports>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.marketing.contacts.exports(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetMarketingContactsExportsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.marketing.contacts.exports>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.marketing.contacts.exports>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.marketing.contacts.exports>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.marketing.contacts.exports>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetMarketingContactsExportsIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.marketing.contacts.exports>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.marketing.contacts.exports(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutMarketingContactsImportsKey() {
  return ['marketing', '/marketing/contacts/imports', 'PUT'] as const
}

export function usePutMarketingContactsImports<
  TError = Exclude<
    Awaited<ReturnType<typeof client.marketing.contacts.imports.put>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.marketing.contacts.imports.put>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.marketing.contacts.imports.put>[0]
      options?: Parameters<typeof client.marketing.contacts.imports.put>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutMarketingContactsImportsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.marketing.contacts.imports.put>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.marketing.contacts.imports.put>[0]
        options?: Parameters<typeof client.marketing.contacts.imports.put>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.marketing.contacts.imports.put>[0]
            options?: Parameters<typeof client.marketing.contacts.imports.put>[1]
          }
        },
      ) => {
        const { data, error } = await client.marketing.contacts.imports.put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetMarketingContactsImportsIdKey(
  params: Parameters<typeof client.marketing.contacts.imports>[0],
) {
  return ['marketing', '/marketing/contacts/imports/{id}', params] as const
}

export function useGetMarketingContactsImportsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.marketing.contacts.imports>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.marketing.contacts.imports>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.marketing.contacts.imports>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.marketing.contacts.imports>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetMarketingContactsImportsIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.marketing.contacts.imports>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.marketing.contacts.imports(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetMarketingContactsImportsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.marketing.contacts.imports>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.marketing.contacts.imports>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.marketing.contacts.imports>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.marketing.contacts.imports>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetMarketingContactsImportsIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.marketing.contacts.imports>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.marketing.contacts.imports(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostMarketingContactsSearchKey() {
  return ['marketing', '/marketing/contacts/search', 'POST'] as const
}

export function usePostMarketingContactsSearch<
  TError = Exclude<
    Awaited<ReturnType<typeof client.marketing.contacts.search.post>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.marketing.contacts.search.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.marketing.contacts.search.post>[0]
      options?: Parameters<typeof client.marketing.contacts.search.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostMarketingContactsSearchKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.marketing.contacts.search.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.marketing.contacts.search.post>[0]
        options?: Parameters<typeof client.marketing.contacts.search.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.marketing.contacts.search.post>[0]
            options?: Parameters<typeof client.marketing.contacts.search.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.marketing.contacts.search.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostMarketingContactsSearchEmailsKey() {
  return ['marketing', '/marketing/contacts/search/emails', 'POST'] as const
}

export function usePostMarketingContactsSearchEmails<
  TError = Exclude<
    Awaited<ReturnType<typeof client.marketing.contacts.search.emails.post>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.marketing.contacts.search.emails.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.marketing.contacts.search.emails.post>[0]
      options?: Parameters<typeof client.marketing.contacts.search.emails.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostMarketingContactsSearchEmailsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.marketing.contacts.search.emails.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.marketing.contacts.search.emails.post>[0]
        options?: Parameters<typeof client.marketing.contacts.search.emails.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.marketing.contacts.search.emails.post>[0]
            options?: Parameters<typeof client.marketing.contacts.search.emails.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.marketing.contacts.search.emails.post(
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

export function getGetMarketingContactsIdKey(
  params: Parameters<typeof client.marketing.contacts>[0],
) {
  return ['marketing', '/marketing/contacts/{id}', params] as const
}

export function useGetMarketingContactsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.marketing.contacts>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.marketing.contacts>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.marketing.contacts>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.marketing.contacts>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetMarketingContactsIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.marketing.contacts>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.marketing.contacts(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetMarketingContactsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.marketing.contacts>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.marketing.contacts>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.marketing.contacts>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.marketing.contacts>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetMarketingContactsIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.marketing.contacts>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.marketing.contacts(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetMarketingFieldDefinitionsKey() {
  return ['marketing', '/marketing/field_definitions'] as const
}

export function useGetMarketingFieldDefinitions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.marketing.field_definitions.get>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.marketing.field_definitions.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.marketing.field_definitions.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetMarketingFieldDefinitionsKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<typeof client.marketing.field_definitions.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.marketing.field_definitions.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetMarketingFieldDefinitions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.marketing.field_definitions.get>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.marketing.field_definitions.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.marketing.field_definitions.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetMarketingFieldDefinitionsKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<typeof client.marketing.field_definitions.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.marketing.field_definitions.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostMarketingFieldDefinitionsKey() {
  return ['marketing', '/marketing/field_definitions', 'POST'] as const
}

export function usePostMarketingFieldDefinitions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.marketing.field_definitions.post>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.marketing.field_definitions.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.marketing.field_definitions.post>[0]
      options?: Parameters<typeof client.marketing.field_definitions.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostMarketingFieldDefinitionsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.marketing.field_definitions.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.marketing.field_definitions.post>[0]
        options?: Parameters<typeof client.marketing.field_definitions.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.marketing.field_definitions.post>[0]
            options?: Parameters<typeof client.marketing.field_definitions.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.marketing.field_definitions.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteMarketingFieldDefinitionsCustomFieldIdKey() {
  return ['marketing', '/marketing/field_definitions/{custom_field_id}', 'DELETE'] as const
}

export function useDeleteMarketingFieldDefinitionsCustomFieldId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.marketing.field_definitions>['delete']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.marketing.field_definitions>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.marketing.field_definitions>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.marketing.field_definitions>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.marketing.field_definitions>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteMarketingFieldDefinitionsCustomFieldIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.marketing.field_definitions>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.marketing.field_definitions>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.marketing.field_definitions>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.marketing.field_definitions>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.marketing.field_definitions>['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client.marketing
          .field_definitions(params)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPatchMarketingFieldDefinitionsCustomFieldIdKey() {
  return ['marketing', '/marketing/field_definitions/{custom_field_id}', 'PATCH'] as const
}

export function usePatchMarketingFieldDefinitionsCustomFieldId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.marketing.field_definitions>['patch']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.marketing.field_definitions>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.marketing.field_definitions>['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.marketing.field_definitions>['patch']>[0]
        options?: Parameters<ReturnType<typeof client.marketing.field_definitions>['patch']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPatchMarketingFieldDefinitionsCustomFieldIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.marketing.field_definitions>['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.marketing.field_definitions>['patch']>[0]
        options?: Parameters<ReturnType<typeof client.marketing.field_definitions>['patch']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.marketing.field_definitions>['patch']>[0]
            options?: Parameters<ReturnType<typeof client.marketing.field_definitions>['patch']>[1]
          }
        },
      ) => {
        const { data, error } = await client.marketing
          .field_definitions(params)
          .patch(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetMarketingListsKey(
  options?: Parameters<typeof client.marketing.lists.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['marketing', '/marketing/lists', keyArgs] as const
}

export function useGetMarketingLists<
  TError = Exclude<Awaited<ReturnType<typeof client.marketing.lists.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.marketing.lists.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.marketing.lists.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetMarketingListsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.marketing.lists.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.marketing.lists.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetMarketingLists<
  TError = Exclude<Awaited<ReturnType<typeof client.marketing.lists.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.marketing.lists.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.marketing.lists.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetMarketingListsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.marketing.lists.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.marketing.lists.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostMarketingListsKey() {
  return ['marketing', '/marketing/lists', 'POST'] as const
}

export function usePostMarketingLists<
  TError = Exclude<Awaited<ReturnType<typeof client.marketing.lists.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.marketing.lists.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.marketing.lists.post>[0]
      options?: Parameters<typeof client.marketing.lists.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostMarketingListsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.marketing.lists.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.marketing.lists.post>[0]
        options?: Parameters<typeof client.marketing.lists.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.marketing.lists.post>[0]
            options?: Parameters<typeof client.marketing.lists.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.marketing.lists.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetMarketingListsIdKey(
  params: Parameters<typeof client.marketing.lists>[0],
  options?: Parameters<ReturnType<typeof client.marketing.lists>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['marketing', '/marketing/lists/{id}', params, keyArgs] as const
}

export function useGetMarketingListsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.marketing.lists>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.marketing.lists>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.marketing.lists>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.marketing.lists>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetMarketingListsIdKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.marketing.lists>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.marketing.lists(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetMarketingListsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.marketing.lists>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.marketing.lists>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.marketing.lists>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.marketing.lists>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetMarketingListsIdKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.marketing.lists>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.marketing.lists(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getDeleteMarketingListsIdKey() {
  return ['marketing', '/marketing/lists/{id}', 'DELETE'] as const
}

export function useDeleteMarketingListsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.marketing.lists>['delete']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.marketing.lists>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.marketing.lists>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.marketing.lists>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.marketing.lists>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteMarketingListsIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.marketing.lists>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.marketing.lists>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.marketing.lists>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.marketing.lists>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.marketing.lists>['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client.marketing.lists(params).delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPatchMarketingListsIdKey() {
  return ['marketing', '/marketing/lists/{id}', 'PATCH'] as const
}

export function usePatchMarketingListsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.marketing.lists>['patch']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.marketing.lists>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.marketing.lists>['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.marketing.lists>['patch']>[0]
        options?: Parameters<ReturnType<typeof client.marketing.lists>['patch']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPatchMarketingListsIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.marketing.lists>['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.marketing.lists>['patch']>[0]
        options?: Parameters<ReturnType<typeof client.marketing.lists>['patch']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.marketing.lists>['patch']>[0]
            options?: Parameters<ReturnType<typeof client.marketing.lists>['patch']>[1]
          }
        },
      ) => {
        const { data, error } = await client.marketing.lists(params).patch(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteMarketingListsIdContactsKey() {
  return ['marketing', '/marketing/lists/{id}/contacts', 'DELETE'] as const
}

export function useDeleteMarketingListsIdContacts<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.marketing.lists>['contacts']['delete']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.marketing.lists>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.marketing.lists>['contacts']['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.marketing.lists>['contacts']['delete']>[0]
        options: Parameters<ReturnType<typeof client.marketing.lists>['contacts']['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteMarketingListsIdContactsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.marketing.lists>['contacts']['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.marketing.lists>['contacts']['delete']>[0]
        options: Parameters<ReturnType<typeof client.marketing.lists>['contacts']['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.marketing.lists>['contacts']['delete']>[0]
            options: Parameters<ReturnType<typeof client.marketing.lists>['contacts']['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client.marketing
          .lists(params)
          .contacts.delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetMarketingListsIdContactsCountKey(
  params: Parameters<typeof client.marketing.lists>[0],
) {
  return ['marketing', '/marketing/lists/{id}/contacts/count', params] as const
}

export function useGetMarketingListsIdContactsCount<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.marketing.lists>['contacts']['count']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.marketing.lists>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.marketing.lists>['contacts']['count']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.marketing.lists>['contacts']['count']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetMarketingListsIdContactsCountKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.marketing.lists>['contacts']['count']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.marketing
          .lists(params)
          .contacts.count.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetMarketingListsIdContactsCount<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.marketing.lists>['contacts']['count']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.marketing.lists>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.marketing.lists>['contacts']['count']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.marketing.lists>['contacts']['count']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetMarketingListsIdContactsCountKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.marketing.lists>['contacts']['count']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.marketing
          .lists(params)
          .contacts.count.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetMarketingSegmentsKey(
  options?: Parameters<typeof client.marketing.segments.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['marketing', '/marketing/segments', keyArgs] as const
}

export function useGetMarketingSegments<
  TError = Exclude<Awaited<ReturnType<typeof client.marketing.segments.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.marketing.segments.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.marketing.segments.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetMarketingSegmentsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.marketing.segments.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.marketing.segments.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetMarketingSegments<
  TError = Exclude<Awaited<ReturnType<typeof client.marketing.segments.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.marketing.segments.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.marketing.segments.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetMarketingSegmentsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.marketing.segments.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.marketing.segments.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostMarketingSegmentsKey() {
  return ['marketing', '/marketing/segments', 'POST'] as const
}

export function usePostMarketingSegments<
  TError = Exclude<Awaited<ReturnType<typeof client.marketing.segments.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.marketing.segments.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.marketing.segments.post>[0]
      options?: Parameters<typeof client.marketing.segments.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostMarketingSegmentsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.marketing.segments.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.marketing.segments.post>[0]
        options?: Parameters<typeof client.marketing.segments.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.marketing.segments.post>[0]
            options?: Parameters<typeof client.marketing.segments.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.marketing.segments.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetMarketingSegments20Key(
  options?: Parameters<(typeof client.marketing.segments)['2.0']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['marketing', '/marketing/segments/2.0', keyArgs] as const
}

export function useGetMarketingSegments20<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.marketing.segments)['2.0']['get']>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.marketing.segments)['2.0']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client.marketing.segments)['2.0']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetMarketingSegments20Key(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<(typeof client.marketing.segments)['2.0']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.marketing.segments['2.0'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetMarketingSegments20<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.marketing.segments)['2.0']['get']>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.marketing.segments)['2.0']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client.marketing.segments)['2.0']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetMarketingSegments20Key(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<(typeof client.marketing.segments)['2.0']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.marketing.segments['2.0'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostMarketingSegments20Key() {
  return ['marketing', '/marketing/segments/2.0', 'POST'] as const
}

export function usePostMarketingSegments20<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.marketing.segments)['2.0']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.marketing.segments)['2.0']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client.marketing.segments)['2.0']['post']>[0]
      options?: Parameters<(typeof client.marketing.segments)['2.0']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostMarketingSegments20Key()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client.marketing.segments)['2.0']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client.marketing.segments)['2.0']['post']>[0]
        options?: Parameters<(typeof client.marketing.segments)['2.0']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client.marketing.segments)['2.0']['post']>[0]
            options?: Parameters<(typeof client.marketing.segments)['2.0']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.marketing.segments['2.0'].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetMarketingSegments20SegmentIdKey(
  params: Parameters<(typeof client.marketing.segments)['2.0']>[0],
  options?: Parameters<ReturnType<(typeof client.marketing.segments)['2.0']>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['marketing', '/marketing/segments/2.0/{segment_id}', params, keyArgs] as const
}

export function useGetMarketingSegments20SegmentId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.marketing.segments)['2.0']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.marketing.segments)['2.0']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.marketing.segments)['2.0']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<(typeof client.marketing.segments)['2.0']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetMarketingSegments20SegmentIdKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.marketing.segments)['2.0']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.marketing.segments['2.0'](params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetMarketingSegments20SegmentId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.marketing.segments)['2.0']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.marketing.segments)['2.0']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.marketing.segments)['2.0']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<(typeof client.marketing.segments)['2.0']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetMarketingSegments20SegmentIdKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.marketing.segments)['2.0']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.marketing.segments['2.0'](params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getDeleteMarketingSegments20SegmentIdKey() {
  return ['marketing', '/marketing/segments/2.0/{segment_id}', 'DELETE'] as const
}

export function useDeleteMarketingSegments20SegmentId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.marketing.segments)['2.0']>['delete']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.marketing.segments)['2.0']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.marketing.segments)['2.0']>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<(typeof client.marketing.segments)['2.0']>['delete']>[0]
        options?: Parameters<ReturnType<(typeof client.marketing.segments)['2.0']>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteMarketingSegments20SegmentIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.marketing.segments)['2.0']>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<(typeof client.marketing.segments)['2.0']>['delete']>[0]
        options?: Parameters<ReturnType<(typeof client.marketing.segments)['2.0']>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<(typeof client.marketing.segments)['2.0']>['delete']>[0]
            options?: Parameters<ReturnType<(typeof client.marketing.segments)['2.0']>['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client.marketing.segments['2.0'](params).delete(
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

export function getPatchMarketingSegments20SegmentIdKey() {
  return ['marketing', '/marketing/segments/2.0/{segment_id}', 'PATCH'] as const
}

export function usePatchMarketingSegments20SegmentId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.marketing.segments)['2.0']>['patch']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.marketing.segments)['2.0']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.marketing.segments)['2.0']>['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<(typeof client.marketing.segments)['2.0']>['patch']>[0]
        options?: Parameters<ReturnType<(typeof client.marketing.segments)['2.0']>['patch']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPatchMarketingSegments20SegmentIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.marketing.segments)['2.0']>['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<(typeof client.marketing.segments)['2.0']>['patch']>[0]
        options?: Parameters<ReturnType<(typeof client.marketing.segments)['2.0']>['patch']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<(typeof client.marketing.segments)['2.0']>['patch']>[0]
            options?: Parameters<ReturnType<(typeof client.marketing.segments)['2.0']>['patch']>[1]
          }
        },
      ) => {
        const { data, error } = await client.marketing.segments['2.0'](params).patch(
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

export function getPostMarketingSegmentsDeleteKey() {
  return ['marketing', '/marketing/segments/delete', 'POST'] as const
}

export function usePostMarketingSegmentsDelete<
  TError = Exclude<
    Awaited<ReturnType<typeof client.marketing.segments.delete.post>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.marketing.segments.delete.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.marketing.segments.delete.post>[0]
      options?: Parameters<typeof client.marketing.segments.delete.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostMarketingSegmentsDeleteKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.marketing.segments.delete.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.marketing.segments.delete.post>[0]
        options?: Parameters<typeof client.marketing.segments.delete.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.marketing.segments.delete.post>[0]
            options?: Parameters<typeof client.marketing.segments.delete.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.marketing.segments.delete.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetMarketingSegmentsSegmentIdKey(
  params: Parameters<typeof client.marketing.segments>[0],
  options?: Parameters<ReturnType<typeof client.marketing.segments>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['marketing', '/marketing/segments/{segment_id}', params, keyArgs] as const
}

export function useGetMarketingSegmentsSegmentId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.marketing.segments>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.marketing.segments>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.marketing.segments>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.marketing.segments>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetMarketingSegmentsSegmentIdKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.marketing.segments>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.marketing.segments(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetMarketingSegmentsSegmentId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.marketing.segments>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.marketing.segments>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.marketing.segments>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.marketing.segments>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetMarketingSegmentsSegmentIdKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.marketing.segments>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.marketing.segments(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getDeleteMarketingSegmentsSegmentIdKey() {
  return ['marketing', '/marketing/segments/{segment_id}', 'DELETE'] as const
}

export function useDeleteMarketingSegmentsSegmentId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.marketing.segments>['delete']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.marketing.segments>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.marketing.segments>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.marketing.segments>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.marketing.segments>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteMarketingSegmentsSegmentIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.marketing.segments>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.marketing.segments>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.marketing.segments>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.marketing.segments>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.marketing.segments>['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client.marketing
          .segments(params)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPatchMarketingSegmentsSegmentIdKey() {
  return ['marketing', '/marketing/segments/{segment_id}', 'PATCH'] as const
}

export function usePatchMarketingSegmentsSegmentId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.marketing.segments>['patch']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.marketing.segments>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.marketing.segments>['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.marketing.segments>['patch']>[0]
        options?: Parameters<ReturnType<typeof client.marketing.segments>['patch']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPatchMarketingSegmentsSegmentIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.marketing.segments>['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.marketing.segments>['patch']>[0]
        options?: Parameters<ReturnType<typeof client.marketing.segments>['patch']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.marketing.segments>['patch']>[0]
            options?: Parameters<ReturnType<typeof client.marketing.segments>['patch']>[1]
          }
        },
      ) => {
        const { data, error } = await client.marketing.segments(params).patch(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostMarketingSendersKey() {
  return ['marketing', '/marketing/senders', 'POST'] as const
}

export function usePostMarketingSenders<
  TError = Exclude<Awaited<ReturnType<typeof client.marketing.senders.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.marketing.senders.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.marketing.senders.post>[0]
      options?: Parameters<typeof client.marketing.senders.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostMarketingSendersKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.marketing.senders.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.marketing.senders.post>[0]
        options?: Parameters<typeof client.marketing.senders.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.marketing.senders.post>[0]
            options?: Parameters<typeof client.marketing.senders.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.marketing.senders.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetMarketingSinglesendsKey(
  options?: Parameters<typeof client.marketing.singlesends.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['marketing', '/marketing/singlesends', keyArgs] as const
}

export function useGetMarketingSinglesends<
  TError = Exclude<Awaited<ReturnType<typeof client.marketing.singlesends.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.marketing.singlesends.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.marketing.singlesends.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetMarketingSinglesendsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<typeof client.marketing.singlesends.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.marketing.singlesends.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetMarketingSinglesends<
  TError = Exclude<Awaited<ReturnType<typeof client.marketing.singlesends.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.marketing.singlesends.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.marketing.singlesends.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetMarketingSinglesendsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<typeof client.marketing.singlesends.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.marketing.singlesends.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostMarketingSinglesendsKey() {
  return ['marketing', '/marketing/singlesends', 'POST'] as const
}

export function usePostMarketingSinglesends<
  TError = Exclude<Awaited<ReturnType<typeof client.marketing.singlesends.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.marketing.singlesends.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.marketing.singlesends.post>[0]
      options?: Parameters<typeof client.marketing.singlesends.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostMarketingSinglesendsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.marketing.singlesends.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.marketing.singlesends.post>[0]
        options?: Parameters<typeof client.marketing.singlesends.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.marketing.singlesends.post>[0]
            options?: Parameters<typeof client.marketing.singlesends.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.marketing.singlesends.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteMarketingSinglesendsKey() {
  return ['marketing', '/marketing/singlesends', 'DELETE'] as const
}

export function useDeleteMarketingSinglesends<
  TError = Exclude<Awaited<ReturnType<typeof client.marketing.singlesends.delete>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.marketing.singlesends.delete>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body?: Parameters<typeof client.marketing.singlesends.delete>[0]
      options?: Parameters<typeof client.marketing.singlesends.delete>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteMarketingSinglesendsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.marketing.singlesends.delete>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<typeof client.marketing.singlesends.delete>[0]
        options?: Parameters<typeof client.marketing.singlesends.delete>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<typeof client.marketing.singlesends.delete>[0]
            options?: Parameters<typeof client.marketing.singlesends.delete>[1]
          }
        },
      ) => {
        const { data, error } = await client.marketing.singlesends.delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetMarketingSinglesendsCategoriesKey() {
  return ['marketing', '/marketing/singlesends/categories'] as const
}

export function useGetMarketingSinglesendsCategories<
  TError = Exclude<
    Awaited<ReturnType<typeof client.marketing.singlesends.categories.get>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.marketing.singlesends.categories.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.marketing.singlesends.categories.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetMarketingSinglesendsCategoriesKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<typeof client.marketing.singlesends.categories.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.marketing.singlesends.categories.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetMarketingSinglesendsCategories<
  TError = Exclude<
    Awaited<ReturnType<typeof client.marketing.singlesends.categories.get>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.marketing.singlesends.categories.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.marketing.singlesends.categories.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetMarketingSinglesendsCategoriesKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<typeof client.marketing.singlesends.categories.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.marketing.singlesends.categories.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostMarketingSinglesendsSearchKey() {
  return ['marketing', '/marketing/singlesends/search', 'POST'] as const
}

export function usePostMarketingSinglesendsSearch<
  TError = Exclude<
    Awaited<ReturnType<typeof client.marketing.singlesends.search.post>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.marketing.singlesends.search.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.marketing.singlesends.search.post>[0]
      options?: Parameters<typeof client.marketing.singlesends.search.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostMarketingSinglesendsSearchKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.marketing.singlesends.search.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.marketing.singlesends.search.post>[0]
        options?: Parameters<typeof client.marketing.singlesends.search.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.marketing.singlesends.search.post>[0]
            options?: Parameters<typeof client.marketing.singlesends.search.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.marketing.singlesends.search.post(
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

export function getGetMarketingSinglesendsIdKey(
  params: Parameters<typeof client.marketing.singlesends>[0],
) {
  return ['marketing', '/marketing/singlesends/{id}', params] as const
}

export function useGetMarketingSinglesendsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.marketing.singlesends>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.marketing.singlesends>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.marketing.singlesends>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.marketing.singlesends>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetMarketingSinglesendsIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.marketing.singlesends>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.marketing.singlesends(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetMarketingSinglesendsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.marketing.singlesends>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.marketing.singlesends>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.marketing.singlesends>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.marketing.singlesends>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetMarketingSinglesendsIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.marketing.singlesends>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.marketing.singlesends(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostMarketingSinglesendsIdKey() {
  return ['marketing', '/marketing/singlesends/{id}', 'POST'] as const
}

export function usePostMarketingSinglesendsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.marketing.singlesends>['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.marketing.singlesends>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.marketing.singlesends>['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.marketing.singlesends>['post']>[0]
        options?: Parameters<ReturnType<typeof client.marketing.singlesends>['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostMarketingSinglesendsIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.marketing.singlesends>['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.marketing.singlesends>['post']>[0]
        options?: Parameters<ReturnType<typeof client.marketing.singlesends>['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.marketing.singlesends>['post']>[0]
            options?: Parameters<ReturnType<typeof client.marketing.singlesends>['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.marketing
          .singlesends(params)
          .post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteMarketingSinglesendsIdKey() {
  return ['marketing', '/marketing/singlesends/{id}', 'DELETE'] as const
}

export function useDeleteMarketingSinglesendsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.marketing.singlesends>['delete']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.marketing.singlesends>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.marketing.singlesends>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.marketing.singlesends>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.marketing.singlesends>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteMarketingSinglesendsIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.marketing.singlesends>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.marketing.singlesends>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.marketing.singlesends>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.marketing.singlesends>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.marketing.singlesends>['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client.marketing
          .singlesends(params)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPatchMarketingSinglesendsIdKey() {
  return ['marketing', '/marketing/singlesends/{id}', 'PATCH'] as const
}

export function usePatchMarketingSinglesendsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.marketing.singlesends>['patch']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.marketing.singlesends>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.marketing.singlesends>['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.marketing.singlesends>['patch']>[0]
        options?: Parameters<ReturnType<typeof client.marketing.singlesends>['patch']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPatchMarketingSinglesendsIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.marketing.singlesends>['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.marketing.singlesends>['patch']>[0]
        options?: Parameters<ReturnType<typeof client.marketing.singlesends>['patch']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.marketing.singlesends>['patch']>[0]
            options?: Parameters<ReturnType<typeof client.marketing.singlesends>['patch']>[1]
          }
        },
      ) => {
        const { data, error } = await client.marketing
          .singlesends(params)
          .patch(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPutMarketingSinglesendsIdScheduleKey() {
  return ['marketing', '/marketing/singlesends/{id}/schedule', 'PUT'] as const
}

export function usePutMarketingSinglesendsIdSchedule<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.marketing.singlesends>['schedule']['put']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.marketing.singlesends>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.marketing.singlesends>['schedule']['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.marketing.singlesends>['schedule']['put']>[0]
        options?: Parameters<ReturnType<typeof client.marketing.singlesends>['schedule']['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutMarketingSinglesendsIdScheduleKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.marketing.singlesends>['schedule']['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.marketing.singlesends>['schedule']['put']>[0]
        options?: Parameters<ReturnType<typeof client.marketing.singlesends>['schedule']['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.marketing.singlesends>['schedule']['put']>[0]
            options?: Parameters<
              ReturnType<typeof client.marketing.singlesends>['schedule']['put']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.marketing
          .singlesends(params)
          .schedule.put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteMarketingSinglesendsIdScheduleKey() {
  return ['marketing', '/marketing/singlesends/{id}/schedule', 'DELETE'] as const
}

export function useDeleteMarketingSinglesendsIdSchedule<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.marketing.singlesends>['schedule']['delete']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.marketing.singlesends>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.marketing.singlesends>['schedule']['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.marketing.singlesends>['schedule']['delete']>[0]
        options?: Parameters<
          ReturnType<typeof client.marketing.singlesends>['schedule']['delete']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteMarketingSinglesendsIdScheduleKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.marketing.singlesends>['schedule']['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.marketing.singlesends>['schedule']['delete']>[0]
        options?: Parameters<
          ReturnType<typeof client.marketing.singlesends>['schedule']['delete']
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
              ReturnType<typeof client.marketing.singlesends>['schedule']['delete']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.marketing.singlesends>['schedule']['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.marketing
          .singlesends(params)
          .schedule.delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetMarketingStatsAutomationsKey(
  options?: Parameters<typeof client.marketing.stats.automations.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['marketing', '/marketing/stats/automations', keyArgs] as const
}

export function useGetMarketingStatsAutomations<
  TError = Exclude<
    Awaited<ReturnType<typeof client.marketing.stats.automations.get>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.marketing.stats.automations.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.marketing.stats.automations.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetMarketingStatsAutomationsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<typeof client.marketing.stats.automations.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.marketing.stats.automations.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetMarketingStatsAutomations<
  TError = Exclude<
    Awaited<ReturnType<typeof client.marketing.stats.automations.get>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.marketing.stats.automations.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.marketing.stats.automations.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetMarketingStatsAutomationsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<typeof client.marketing.stats.automations.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.marketing.stats.automations.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetMarketingStatsAutomationsExportKey(
  options?: Parameters<typeof client.marketing.stats.automations.export.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['marketing', '/marketing/stats/automations/export', keyArgs] as const
}

export function useGetMarketingStatsAutomationsExport<
  TError = Exclude<
    Awaited<ReturnType<typeof client.marketing.stats.automations.export.get>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.marketing.stats.automations.export.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.marketing.stats.automations.export.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetMarketingStatsAutomationsExportKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<typeof client.marketing.stats.automations.export.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.marketing.stats.automations.export.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetMarketingStatsAutomationsExport<
  TError = Exclude<
    Awaited<ReturnType<typeof client.marketing.stats.automations.export.get>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.marketing.stats.automations.export.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.marketing.stats.automations.export.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetMarketingStatsAutomationsExportKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<typeof client.marketing.stats.automations.export.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.marketing.stats.automations.export.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetMarketingStatsAutomationsIdKey(
  params: Parameters<typeof client.marketing.stats.automations>[0],
  options?: Parameters<ReturnType<typeof client.marketing.stats.automations>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['marketing', '/marketing/stats/automations/{id}', params, keyArgs] as const
}

export function useGetMarketingStatsAutomationsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.marketing.stats.automations>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.marketing.stats.automations>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.marketing.stats.automations>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.marketing.stats.automations>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetMarketingStatsAutomationsIdKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.marketing.stats.automations>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.marketing.stats.automations(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetMarketingStatsAutomationsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.marketing.stats.automations>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.marketing.stats.automations>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.marketing.stats.automations>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.marketing.stats.automations>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetMarketingStatsAutomationsIdKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.marketing.stats.automations>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.marketing.stats.automations(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetMarketingStatsAutomationsIdLinksKey(
  params: Parameters<typeof client.marketing.stats.automations>[0],
  options?: Parameters<ReturnType<typeof client.marketing.stats.automations>['links']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['marketing', '/marketing/stats/automations/{id}/links', params, keyArgs] as const
}

export function useGetMarketingStatsAutomationsIdLinks<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.marketing.stats.automations>['links']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.marketing.stats.automations>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.marketing.stats.automations>['links']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.marketing.stats.automations>['links']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetMarketingStatsAutomationsIdLinksKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.marketing.stats.automations>['links']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.marketing.stats
          .automations(params)
          .links.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetMarketingStatsAutomationsIdLinks<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.marketing.stats.automations>['links']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.marketing.stats.automations>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.marketing.stats.automations>['links']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.marketing.stats.automations>['links']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetMarketingStatsAutomationsIdLinksKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.marketing.stats.automations>['links']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.marketing.stats
          .automations(params)
          .links.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetMarketingStatsSinglesendsKey(
  options?: Parameters<typeof client.marketing.stats.singlesends.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['marketing', '/marketing/stats/singlesends', keyArgs] as const
}

export function useGetMarketingStatsSinglesends<
  TError = Exclude<
    Awaited<ReturnType<typeof client.marketing.stats.singlesends.get>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.marketing.stats.singlesends.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.marketing.stats.singlesends.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetMarketingStatsSinglesendsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<typeof client.marketing.stats.singlesends.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.marketing.stats.singlesends.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetMarketingStatsSinglesends<
  TError = Exclude<
    Awaited<ReturnType<typeof client.marketing.stats.singlesends.get>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.marketing.stats.singlesends.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.marketing.stats.singlesends.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetMarketingStatsSinglesendsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<typeof client.marketing.stats.singlesends.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.marketing.stats.singlesends.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetMarketingStatsSinglesendsExportKey(
  options?: Parameters<typeof client.marketing.stats.singlesends.export.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['marketing', '/marketing/stats/singlesends/export', keyArgs] as const
}

export function useGetMarketingStatsSinglesendsExport<
  TError = Exclude<
    Awaited<ReturnType<typeof client.marketing.stats.singlesends.export.get>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.marketing.stats.singlesends.export.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.marketing.stats.singlesends.export.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetMarketingStatsSinglesendsExportKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<typeof client.marketing.stats.singlesends.export.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.marketing.stats.singlesends.export.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetMarketingStatsSinglesendsExport<
  TError = Exclude<
    Awaited<ReturnType<typeof client.marketing.stats.singlesends.export.get>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.marketing.stats.singlesends.export.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.marketing.stats.singlesends.export.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetMarketingStatsSinglesendsExportKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<typeof client.marketing.stats.singlesends.export.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.marketing.stats.singlesends.export.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetMarketingStatsSinglesendsIdKey(
  params: Parameters<typeof client.marketing.stats.singlesends>[0],
  options?: Parameters<ReturnType<typeof client.marketing.stats.singlesends>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['marketing', '/marketing/stats/singlesends/{id}', params, keyArgs] as const
}

export function useGetMarketingStatsSinglesendsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.marketing.stats.singlesends>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.marketing.stats.singlesends>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.marketing.stats.singlesends>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.marketing.stats.singlesends>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetMarketingStatsSinglesendsIdKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.marketing.stats.singlesends>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.marketing.stats.singlesends(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetMarketingStatsSinglesendsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.marketing.stats.singlesends>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.marketing.stats.singlesends>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.marketing.stats.singlesends>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.marketing.stats.singlesends>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetMarketingStatsSinglesendsIdKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.marketing.stats.singlesends>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.marketing.stats.singlesends(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetMarketingStatsSinglesendsIdLinksKey(
  params: Parameters<typeof client.marketing.stats.singlesends>[0],
  options?: Parameters<ReturnType<typeof client.marketing.stats.singlesends>['links']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['marketing', '/marketing/stats/singlesends/{id}/links', params, keyArgs] as const
}

export function useGetMarketingStatsSinglesendsIdLinks<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.marketing.stats.singlesends>['links']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.marketing.stats.singlesends>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.marketing.stats.singlesends>['links']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.marketing.stats.singlesends>['links']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetMarketingStatsSinglesendsIdLinksKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.marketing.stats.singlesends>['links']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.marketing.stats
          .singlesends(params)
          .links.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetMarketingStatsSinglesendsIdLinks<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.marketing.stats.singlesends>['links']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.marketing.stats.singlesends>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.marketing.stats.singlesends>['links']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.marketing.stats.singlesends>['links']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetMarketingStatsSinglesendsIdLinksKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.marketing.stats.singlesends>['links']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.marketing.stats
          .singlesends(params)
          .links.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostMarketingTestSendEmailKey() {
  return ['marketing', '/marketing/test/send_email', 'POST'] as const
}

export function usePostMarketingTestSendEmail<
  TError = Exclude<
    Awaited<ReturnType<typeof client.marketing.test.send_email.post>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.marketing.test.send_email.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.marketing.test.send_email.post>[0]
      options?: Parameters<typeof client.marketing.test.send_email.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostMarketingTestSendEmailKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.marketing.test.send_email.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.marketing.test.send_email.post>[0]
        options?: Parameters<typeof client.marketing.test.send_email.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.marketing.test.send_email.post>[0]
            options?: Parameters<typeof client.marketing.test.send_email.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.marketing.test.send_email.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetMessagesKey(options: Parameters<typeof client.messages.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['messages', '/messages', keyArgs] as const
}

export function useGetMessages<
  TError = Exclude<Awaited<ReturnType<typeof client.messages.get>>['error'], null>,
>(options: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.messages.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.messages.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetMessagesKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.messages.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.messages.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetMessages<
  TError = Exclude<Awaited<ReturnType<typeof client.messages.get>>['error'], null>,
>(options: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.messages.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.messages.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetMessagesKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.messages.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.messages.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostMessagesDownloadKey() {
  return ['messages', '/messages/download', 'POST'] as const
}

export function usePostMessagesDownload<
  TError = Exclude<Awaited<ReturnType<typeof client.messages.download.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.messages.download.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body?: Parameters<typeof client.messages.download.post>[0]
      options: Parameters<typeof client.messages.download.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostMessagesDownloadKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.messages.download.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body?: Parameters<typeof client.messages.download.post>[0]
        options: Parameters<typeof client.messages.download.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<typeof client.messages.download.post>[0]
            options: Parameters<typeof client.messages.download.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.messages.download.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetMessagesDownloadDownloadUuidKey(
  params: Parameters<typeof client.messages.download>[0],
) {
  return ['messages', '/messages/download/{download_uuid}', params] as const
}

export function useGetMessagesDownloadDownloadUuid<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.messages.download>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.messages.download>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.messages.download>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<ReturnType<typeof client.messages.download>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetMessagesDownloadDownloadUuidKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.messages.download>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.messages.download(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetMessagesDownloadDownloadUuid<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.messages.download>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.messages.download>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.messages.download>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<ReturnType<typeof client.messages.download>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetMessagesDownloadDownloadUuidKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.messages.download>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.messages.download(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetMessagesMsgIdKey(params: Parameters<typeof client.messages>[0]) {
  return ['messages', '/messages/{msg_id}', params] as const
}

export function useGetMessagesMsgId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.messages>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.messages>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.messages>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<ReturnType<typeof client.messages>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetMessagesMsgIdKey(params)
        : customKey
      : null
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

export function useImmutableGetMessagesMsgId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.messages>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.messages>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.messages>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<ReturnType<typeof client.messages>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetMessagesMsgIdKey(params)
        : customKey
      : null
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

export function getGetPartnerSettingsKey(
  options?: Parameters<typeof client.partner_settings.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['partner_settings', '/partner_settings', keyArgs] as const
}

export function useGetPartnerSettings<
  TError = Exclude<Awaited<ReturnType<typeof client.partner_settings.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.partner_settings.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.partner_settings.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetPartnerSettingsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.partner_settings.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.partner_settings.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetPartnerSettings<
  TError = Exclude<Awaited<ReturnType<typeof client.partner_settings.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.partner_settings.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.partner_settings.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetPartnerSettingsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.partner_settings.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.partner_settings.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetPartnerSettingsNewRelicKey() {
  return ['partner_settings', '/partner_settings/new_relic'] as const
}

export function useGetPartnerSettingsNewRelic<
  TError = Exclude<
    Awaited<ReturnType<typeof client.partner_settings.new_relic.get>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.partner_settings.new_relic.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.partner_settings.new_relic.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetPartnerSettingsNewRelicKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<typeof client.partner_settings.new_relic.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.partner_settings.new_relic.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetPartnerSettingsNewRelic<
  TError = Exclude<
    Awaited<ReturnType<typeof client.partner_settings.new_relic.get>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.partner_settings.new_relic.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.partner_settings.new_relic.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetPartnerSettingsNewRelicKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<typeof client.partner_settings.new_relic.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.partner_settings.new_relic.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPatchPartnerSettingsNewRelicKey() {
  return ['partner_settings', '/partner_settings/new_relic', 'PATCH'] as const
}

export function usePatchPartnerSettingsNewRelic<
  TError = Exclude<
    Awaited<ReturnType<typeof client.partner_settings.new_relic.patch>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.partner_settings.new_relic.patch>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.partner_settings.new_relic.patch>[0]
      options?: Parameters<typeof client.partner_settings.new_relic.patch>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPatchPartnerSettingsNewRelicKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.partner_settings.new_relic.patch>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.partner_settings.new_relic.patch>[0]
        options?: Parameters<typeof client.partner_settings.new_relic.patch>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.partner_settings.new_relic.patch>[0]
            options?: Parameters<typeof client.partner_settings.new_relic.patch>[1]
          }
        },
      ) => {
        const { data, error } = await client.partner_settings.new_relic.patch(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetScopesKey() {
  return ['scopes', '/scopes'] as const
}

export function useGetScopes<
  TError = Exclude<Awaited<ReturnType<typeof client.scopes.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.scopes.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.scopes.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetScopesKey() : customKey) : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.scopes.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.scopes.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetScopes<
  TError = Exclude<Awaited<ReturnType<typeof client.scopes.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.scopes.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.scopes.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetScopesKey() : customKey) : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.scopes.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.scopes.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetScopesRequestsKey(
  options?: Parameters<typeof client.scopes.requests.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['scopes', '/scopes/requests', keyArgs] as const
}

export function useGetScopesRequests<
  TError = Exclude<Awaited<ReturnType<typeof client.scopes.requests.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.scopes.requests.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.scopes.requests.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetScopesRequestsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.scopes.requests.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.scopes.requests.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetScopesRequests<
  TError = Exclude<Awaited<ReturnType<typeof client.scopes.requests.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.scopes.requests.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.scopes.requests.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetScopesRequestsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.scopes.requests.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.scopes.requests.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getDeleteScopesRequestsRequestIdKey() {
  return ['scopes', '/scopes/requests/{request_id}', 'DELETE'] as const
}

export function useDeleteScopesRequestsRequestId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.scopes.requests>['delete']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.scopes.requests>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.scopes.requests>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.scopes.requests>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.scopes.requests>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteScopesRequestsRequestIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.scopes.requests>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.scopes.requests>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.scopes.requests>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.scopes.requests>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.scopes.requests>['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client.scopes.requests(params).delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPatchScopesRequestsRequestIdApproveKey() {
  return ['scopes', '/scopes/requests/{request_id}/approve', 'PATCH'] as const
}

export function usePatchScopesRequestsRequestIdApprove<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.scopes.requests>['approve']['patch']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.scopes.requests>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.scopes.requests>['approve']['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.scopes.requests>['approve']['patch']>[0]
        options?: Parameters<ReturnType<typeof client.scopes.requests>['approve']['patch']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPatchScopesRequestsRequestIdApproveKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.scopes.requests>['approve']['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.scopes.requests>['approve']['patch']>[0]
        options?: Parameters<ReturnType<typeof client.scopes.requests>['approve']['patch']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.scopes.requests>['approve']['patch']>[0]
            options?: Parameters<ReturnType<typeof client.scopes.requests>['approve']['patch']>[1]
          }
        },
      ) => {
        const { data, error } = await client.scopes
          .requests(params)
          .approve.patch(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetSendersKey() {
  return ['senders', '/senders'] as const
}

export function useGetSenders<
  TError = Exclude<Awaited<ReturnType<typeof client.senders.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.senders.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.senders.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetSendersKey() : customKey) : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.senders.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.senders.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetSenders<
  TError = Exclude<Awaited<ReturnType<typeof client.senders.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.senders.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.senders.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetSendersKey() : customKey) : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.senders.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.senders.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostSendersKey() {
  return ['senders', '/senders', 'POST'] as const
}

export function usePostSenders<
  TError = Exclude<Awaited<ReturnType<typeof client.senders.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.senders.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.senders.post>[0]
      options?: Parameters<typeof client.senders.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostSendersKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.senders.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.senders.post>[0]
        options?: Parameters<typeof client.senders.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.senders.post>[0]
            options?: Parameters<typeof client.senders.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.senders.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetSendersSenderIdKey(params: Parameters<typeof client.senders>[0]) {
  return ['senders', '/senders/{sender_id}', params] as const
}

export function useGetSendersSenderId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.senders>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.senders>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.senders>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.senders>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetSendersSenderIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.senders>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.senders(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetSendersSenderId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.senders>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.senders>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.senders>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.senders>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetSendersSenderIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.senders>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.senders(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getDeleteSendersSenderIdKey() {
  return ['senders', '/senders/{sender_id}', 'DELETE'] as const
}

export function useDeleteSendersSenderId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.senders>['delete']>>['error'], null>,
>(
  params: Parameters<typeof client.senders>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.senders>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.senders>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.senders>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteSendersSenderIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.senders>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.senders>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.senders>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.senders>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.senders>['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client.senders(params).delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPatchSendersSenderIdKey() {
  return ['senders', '/senders/{sender_id}', 'PATCH'] as const
}

export function usePatchSendersSenderId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.senders>['patch']>>['error'], null>,
>(
  params: Parameters<typeof client.senders>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.senders>['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.senders>['patch']>[0]
        options?: Parameters<ReturnType<typeof client.senders>['patch']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPatchSendersSenderIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.senders>['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.senders>['patch']>[0]
        options?: Parameters<ReturnType<typeof client.senders>['patch']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.senders>['patch']>[0]
            options?: Parameters<ReturnType<typeof client.senders>['patch']>[1]
          }
        },
      ) => {
        const { data, error } = await client.senders(params).patch(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostSendersSenderIdResendVerificationKey() {
  return ['senders', '/senders/{sender_id}/resend_verification', 'POST'] as const
}

export function usePostSendersSenderIdResendVerification<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.senders>['resend_verification']['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.senders>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.senders>['resend_verification']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.senders>['resend_verification']['post']>[0]
        options?: Parameters<ReturnType<typeof client.senders>['resend_verification']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostSendersSenderIdResendVerificationKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.senders>['resend_verification']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.senders>['resend_verification']['post']>[0]
        options?: Parameters<ReturnType<typeof client.senders>['resend_verification']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.senders>['resend_verification']['post']>[0]
            options?: Parameters<
              ReturnType<typeof client.senders>['resend_verification']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .senders(params)
          .resend_verification.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostSsoCertificatesKey() {
  return ['sso', '/sso/certificates', 'POST'] as const
}

export function usePostSsoCertificates<
  TError = Exclude<Awaited<ReturnType<typeof client.sso.certificates.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.sso.certificates.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.sso.certificates.post>[0]
      options?: Parameters<typeof client.sso.certificates.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostSsoCertificatesKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.sso.certificates.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.sso.certificates.post>[0]
        options?: Parameters<typeof client.sso.certificates.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.sso.certificates.post>[0]
            options?: Parameters<typeof client.sso.certificates.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.sso.certificates.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetSsoCertificatesCertIdKey(
  params: Parameters<typeof client.sso.certificates>[0],
) {
  return ['sso', '/sso/certificates/{cert_id}', params] as const
}

export function useGetSsoCertificatesCertId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.sso.certificates>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.sso.certificates>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.sso.certificates>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.sso.certificates>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetSsoCertificatesCertIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.sso.certificates>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.sso.certificates(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetSsoCertificatesCertId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.sso.certificates>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.sso.certificates>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.sso.certificates>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.sso.certificates>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetSsoCertificatesCertIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.sso.certificates>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.sso.certificates(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getDeleteSsoCertificatesCertIdKey() {
  return ['sso', '/sso/certificates/{cert_id}', 'DELETE'] as const
}

export function useDeleteSsoCertificatesCertId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.sso.certificates>['delete']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.sso.certificates>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.sso.certificates>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.sso.certificates>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.sso.certificates>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteSsoCertificatesCertIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.sso.certificates>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.sso.certificates>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.sso.certificates>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.sso.certificates>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.sso.certificates>['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client.sso.certificates(params).delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPatchSsoCertificatesCertIdKey() {
  return ['sso', '/sso/certificates/{cert_id}', 'PATCH'] as const
}

export function usePatchSsoCertificatesCertId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.sso.certificates>['patch']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.sso.certificates>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.sso.certificates>['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.sso.certificates>['patch']>[0]
        options?: Parameters<ReturnType<typeof client.sso.certificates>['patch']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPatchSsoCertificatesCertIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.sso.certificates>['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.sso.certificates>['patch']>[0]
        options?: Parameters<ReturnType<typeof client.sso.certificates>['patch']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.sso.certificates>['patch']>[0]
            options?: Parameters<ReturnType<typeof client.sso.certificates>['patch']>[1]
          }
        },
      ) => {
        const { data, error } = await client.sso.certificates(params).patch(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetSsoIntegrationsKey(
  options?: Parameters<typeof client.sso.integrations.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['sso', '/sso/integrations', keyArgs] as const
}

export function useGetSsoIntegrations<
  TError = Exclude<Awaited<ReturnType<typeof client.sso.integrations.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.sso.integrations.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.sso.integrations.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetSsoIntegrationsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.sso.integrations.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.sso.integrations.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetSsoIntegrations<
  TError = Exclude<Awaited<ReturnType<typeof client.sso.integrations.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.sso.integrations.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.sso.integrations.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetSsoIntegrationsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.sso.integrations.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.sso.integrations.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostSsoIntegrationsKey() {
  return ['sso', '/sso/integrations', 'POST'] as const
}

export function usePostSsoIntegrations<
  TError = Exclude<Awaited<ReturnType<typeof client.sso.integrations.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.sso.integrations.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.sso.integrations.post>[0]
      options?: Parameters<typeof client.sso.integrations.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostSsoIntegrationsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.sso.integrations.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.sso.integrations.post>[0]
        options?: Parameters<typeof client.sso.integrations.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.sso.integrations.post>[0]
            options?: Parameters<typeof client.sso.integrations.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.sso.integrations.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetSsoIntegrationsIdKey(
  params: Parameters<typeof client.sso.integrations>[0],
  options?: Parameters<ReturnType<typeof client.sso.integrations>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['sso', '/sso/integrations/{id}', params, keyArgs] as const
}

export function useGetSsoIntegrationsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.sso.integrations>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.sso.integrations>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.sso.integrations>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.sso.integrations>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetSsoIntegrationsIdKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.sso.integrations>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.sso.integrations(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetSsoIntegrationsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.sso.integrations>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.sso.integrations>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.sso.integrations>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.sso.integrations>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetSsoIntegrationsIdKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.sso.integrations>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.sso.integrations(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getDeleteSsoIntegrationsIdKey() {
  return ['sso', '/sso/integrations/{id}', 'DELETE'] as const
}

export function useDeleteSsoIntegrationsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.sso.integrations>['delete']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.sso.integrations>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.sso.integrations>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.sso.integrations>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.sso.integrations>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteSsoIntegrationsIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.sso.integrations>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.sso.integrations>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.sso.integrations>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.sso.integrations>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.sso.integrations>['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client.sso.integrations(params).delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPatchSsoIntegrationsIdKey() {
  return ['sso', '/sso/integrations/{id}', 'PATCH'] as const
}

export function usePatchSsoIntegrationsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.sso.integrations>['patch']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.sso.integrations>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.sso.integrations>['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.sso.integrations>['patch']>[0]
        options?: Parameters<ReturnType<typeof client.sso.integrations>['patch']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPatchSsoIntegrationsIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.sso.integrations>['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.sso.integrations>['patch']>[0]
        options?: Parameters<ReturnType<typeof client.sso.integrations>['patch']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.sso.integrations>['patch']>[0]
            options?: Parameters<ReturnType<typeof client.sso.integrations>['patch']>[1]
          }
        },
      ) => {
        const { data, error } = await client.sso.integrations(params).patch(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetSsoIntegrationsIntegrationIdCertificatesKey(
  params: Parameters<typeof client.sso.integrations>[0],
) {
  return ['sso', '/sso/integrations/{integration_id}/certificates', params] as const
}

export function useGetSsoIntegrationsIntegrationIdCertificates<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.sso.integrations>['certificates']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.sso.integrations>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.sso.integrations>['certificates']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.sso.integrations>['certificates']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetSsoIntegrationsIntegrationIdCertificatesKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.sso.integrations>['certificates']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.sso
          .integrations(params)
          .certificates.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetSsoIntegrationsIntegrationIdCertificates<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.sso.integrations>['certificates']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.sso.integrations>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.sso.integrations>['certificates']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.sso.integrations>['certificates']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetSsoIntegrationsIntegrationIdCertificatesKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.sso.integrations>['certificates']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.sso
          .integrations(params)
          .certificates.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostSsoTeammatesKey() {
  return ['sso', '/sso/teammates', 'POST'] as const
}

export function usePostSsoTeammates<
  TError = Exclude<Awaited<ReturnType<typeof client.sso.teammates.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.sso.teammates.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.sso.teammates.post>[0]
      options?: Parameters<typeof client.sso.teammates.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostSsoTeammatesKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.sso.teammates.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.sso.teammates.post>[0]
        options?: Parameters<typeof client.sso.teammates.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.sso.teammates.post>[0]
            options?: Parameters<typeof client.sso.teammates.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.sso.teammates.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPatchSsoTeammatesUsernameKey() {
  return ['sso', '/sso/teammates/{username}', 'PATCH'] as const
}

export function usePatchSsoTeammatesUsername<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.sso.teammates>['patch']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.sso.teammates>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.sso.teammates>['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.sso.teammates>['patch']>[0]
        options?: Parameters<ReturnType<typeof client.sso.teammates>['patch']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPatchSsoTeammatesUsernameKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.sso.teammates>['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.sso.teammates>['patch']>[0]
        options?: Parameters<ReturnType<typeof client.sso.teammates>['patch']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.sso.teammates>['patch']>[0]
            options?: Parameters<ReturnType<typeof client.sso.teammates>['patch']>[1]
          }
        },
      ) => {
        const { data, error } = await client.sso.teammates(params).patch(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetStatsKey(options: Parameters<typeof client.stats.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['stats', '/stats', keyArgs] as const
}

export function useGetStats<
  TError = Exclude<Awaited<ReturnType<typeof client.stats.get>>['error'], null>,
>(options: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.stats.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.stats.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetStatsKey(clientOptions) : customKey) : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.stats.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.stats.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetStats<
  TError = Exclude<Awaited<ReturnType<typeof client.stats.get>>['error'], null>,
>(options: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.stats.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.stats.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetStatsKey(clientOptions) : customKey) : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.stats.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.stats.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetSubusersKey(options?: Parameters<typeof client.subusers.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['subusers', '/subusers', keyArgs] as const
}

export function useGetSubusers<
  TError = Exclude<Awaited<ReturnType<typeof client.subusers.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.subusers.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.subusers.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetSubusersKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.subusers.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.subusers.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetSubusers<
  TError = Exclude<Awaited<ReturnType<typeof client.subusers.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.subusers.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.subusers.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetSubusersKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.subusers.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.subusers.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostSubusersKey() {
  return ['subusers', '/subusers', 'POST'] as const
}

export function usePostSubusers<
  TError = Exclude<Awaited<ReturnType<typeof client.subusers.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.subusers.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.subusers.post>[0]
      options?: Parameters<typeof client.subusers.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostSubusersKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.subusers.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.subusers.post>[0]
        options?: Parameters<typeof client.subusers.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.subusers.post>[0]
            options?: Parameters<typeof client.subusers.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.subusers.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetSubusersReputationsKey(
  options?: Parameters<typeof client.subusers.reputations.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['subusers', '/subusers/reputations', keyArgs] as const
}

export function useGetSubusersReputations<
  TError = Exclude<Awaited<ReturnType<typeof client.subusers.reputations.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.subusers.reputations.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.subusers.reputations.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetSubusersReputationsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.subusers.reputations.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.subusers.reputations.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetSubusersReputations<
  TError = Exclude<Awaited<ReturnType<typeof client.subusers.reputations.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.subusers.reputations.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.subusers.reputations.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetSubusersReputationsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.subusers.reputations.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.subusers.reputations.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetSubusersStatsKey(options: Parameters<typeof client.subusers.stats.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['subusers', '/subusers/stats', keyArgs] as const
}

export function useGetSubusersStats<
  TError = Exclude<Awaited<ReturnType<typeof client.subusers.stats.get>>['error'], null>,
>(options: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.subusers.stats.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.subusers.stats.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetSubusersStatsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.subusers.stats.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.subusers.stats.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetSubusersStats<
  TError = Exclude<Awaited<ReturnType<typeof client.subusers.stats.get>>['error'], null>,
>(options: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.subusers.stats.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.subusers.stats.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetSubusersStatsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.subusers.stats.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.subusers.stats.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetSubusersStatsMonthlyKey(
  options: Parameters<typeof client.subusers.stats.monthly.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['subusers', '/subusers/stats/monthly', keyArgs] as const
}

export function useGetSubusersStatsMonthly<
  TError = Exclude<Awaited<ReturnType<typeof client.subusers.stats.monthly.get>>['error'], null>,
>(options: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.subusers.stats.monthly.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.subusers.stats.monthly.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetSubusersStatsMonthlyKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<typeof client.subusers.stats.monthly.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.subusers.stats.monthly.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetSubusersStatsMonthly<
  TError = Exclude<Awaited<ReturnType<typeof client.subusers.stats.monthly.get>>['error'], null>,
>(options: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.subusers.stats.monthly.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.subusers.stats.monthly.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetSubusersStatsMonthlyKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<typeof client.subusers.stats.monthly.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.subusers.stats.monthly.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetSubusersStatsSumsKey(
  options: Parameters<typeof client.subusers.stats.sums.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['subusers', '/subusers/stats/sums', keyArgs] as const
}

export function useGetSubusersStatsSums<
  TError = Exclude<Awaited<ReturnType<typeof client.subusers.stats.sums.get>>['error'], null>,
>(options: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.subusers.stats.sums.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.subusers.stats.sums.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetSubusersStatsSumsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.subusers.stats.sums.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.subusers.stats.sums.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetSubusersStatsSums<
  TError = Exclude<Awaited<ReturnType<typeof client.subusers.stats.sums.get>>['error'], null>,
>(options: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.subusers.stats.sums.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.subusers.stats.sums.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetSubusersStatsSumsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.subusers.stats.sums.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.subusers.stats.sums.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getDeleteSubusersSubuserNameKey() {
  return ['subusers', '/subusers/{subuser_name}', 'DELETE'] as const
}

export function useDeleteSubusersSubuserName<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.subusers>['delete']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.subusers>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.subusers>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.subusers>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.subusers>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteSubusersSubuserNameKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.subusers>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.subusers>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.subusers>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.subusers>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.subusers>['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client.subusers(params).delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPatchSubusersSubuserNameKey() {
  return ['subusers', '/subusers/{subuser_name}', 'PATCH'] as const
}

export function usePatchSubusersSubuserName<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.subusers>['patch']>>['error'], null>,
>(
  params: Parameters<typeof client.subusers>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.subusers>['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.subusers>['patch']>[0]
        options?: Parameters<ReturnType<typeof client.subusers>['patch']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPatchSubusersSubuserNameKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.subusers>['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.subusers>['patch']>[0]
        options?: Parameters<ReturnType<typeof client.subusers>['patch']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.subusers>['patch']>[0]
            options?: Parameters<ReturnType<typeof client.subusers>['patch']>[1]
          }
        },
      ) => {
        const { data, error } = await client.subusers(params).patch(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPutSubusersSubuserNameIpsKey() {
  return ['subusers', '/subusers/{subuser_name}/ips', 'PUT'] as const
}

export function usePutSubusersSubuserNameIps<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.subusers>['ips']['put']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.subusers>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.subusers>['ips']['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.subusers>['ips']['put']>[0]
        options?: Parameters<ReturnType<typeof client.subusers>['ips']['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutSubusersSubuserNameIpsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.subusers>['ips']['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.subusers>['ips']['put']>[0]
        options?: Parameters<ReturnType<typeof client.subusers>['ips']['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.subusers>['ips']['put']>[0]
            options?: Parameters<ReturnType<typeof client.subusers>['ips']['put']>[1]
          }
        },
      ) => {
        const { data, error } = await client.subusers(params).ips.put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetSubusersSubuserNameMonitorKey(params: Parameters<typeof client.subusers>[0]) {
  return ['subusers', '/subusers/{subuser_name}/monitor', params] as const
}

export function useGetSubusersSubuserNameMonitor<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.subusers>['monitor']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.subusers>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.subusers>['monitor']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.subusers>['monitor']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetSubusersSubuserNameMonitorKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.subusers>['monitor']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.subusers(params).monitor.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetSubusersSubuserNameMonitor<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.subusers>['monitor']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.subusers>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.subusers>['monitor']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.subusers>['monitor']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetSubusersSubuserNameMonitorKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.subusers>['monitor']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.subusers(params).monitor.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutSubusersSubuserNameMonitorKey() {
  return ['subusers', '/subusers/{subuser_name}/monitor', 'PUT'] as const
}

export function usePutSubusersSubuserNameMonitor<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.subusers>['monitor']['put']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.subusers>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.subusers>['monitor']['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.subusers>['monitor']['put']>[0]
        options?: Parameters<ReturnType<typeof client.subusers>['monitor']['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutSubusersSubuserNameMonitorKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.subusers>['monitor']['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.subusers>['monitor']['put']>[0]
        options?: Parameters<ReturnType<typeof client.subusers>['monitor']['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.subusers>['monitor']['put']>[0]
            options?: Parameters<ReturnType<typeof client.subusers>['monitor']['put']>[1]
          }
        },
      ) => {
        const { data, error } = await client.subusers(params).monitor.put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostSubusersSubuserNameMonitorKey() {
  return ['subusers', '/subusers/{subuser_name}/monitor', 'POST'] as const
}

export function usePostSubusersSubuserNameMonitor<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.subusers>['monitor']['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.subusers>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.subusers>['monitor']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.subusers>['monitor']['post']>[0]
        options?: Parameters<ReturnType<typeof client.subusers>['monitor']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostSubusersSubuserNameMonitorKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.subusers>['monitor']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.subusers>['monitor']['post']>[0]
        options?: Parameters<ReturnType<typeof client.subusers>['monitor']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.subusers>['monitor']['post']>[0]
            options?: Parameters<ReturnType<typeof client.subusers>['monitor']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.subusers(params).monitor.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteSubusersSubuserNameMonitorKey() {
  return ['subusers', '/subusers/{subuser_name}/monitor', 'DELETE'] as const
}

export function useDeleteSubusersSubuserNameMonitor<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.subusers>['monitor']['delete']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.subusers>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.subusers>['monitor']['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.subusers>['monitor']['delete']>[0]
        options?: Parameters<ReturnType<typeof client.subusers>['monitor']['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteSubusersSubuserNameMonitorKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.subusers>['monitor']['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.subusers>['monitor']['delete']>[0]
        options?: Parameters<ReturnType<typeof client.subusers>['monitor']['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.subusers>['monitor']['delete']>[0]
            options?: Parameters<ReturnType<typeof client.subusers>['monitor']['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client.subusers(params).monitor.delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetSubusersSubuserNameStatsMonthlyKey(
  params: Parameters<typeof client.subusers>[0],
  options: Parameters<ReturnType<typeof client.subusers>['stats']['monthly']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['subusers', '/subusers/{subuser_name}/stats/monthly', params, keyArgs] as const
}

export function useGetSubusersSubuserNameStatsMonthly<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.subusers>['stats']['monthly']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.subusers>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.subusers>['stats']['monthly']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<ReturnType<typeof client.subusers>['stats']['monthly']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetSubusersSubuserNameStatsMonthlyKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.subusers>['stats']['monthly']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.subusers(params).stats.monthly.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetSubusersSubuserNameStatsMonthly<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.subusers>['stats']['monthly']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.subusers>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.subusers>['stats']['monthly']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<ReturnType<typeof client.subusers>['stats']['monthly']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetSubusersSubuserNameStatsMonthlyKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.subusers>['stats']['monthly']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.subusers(params).stats.monthly.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetSuppressionBlocksKey(
  options?: Parameters<typeof client.suppression.blocks.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['suppression', '/suppression/blocks', keyArgs] as const
}

export function useGetSuppressionBlocks<
  TError = Exclude<Awaited<ReturnType<typeof client.suppression.blocks.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.suppression.blocks.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.suppression.blocks.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetSuppressionBlocksKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.suppression.blocks.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.suppression.blocks.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetSuppressionBlocks<
  TError = Exclude<Awaited<ReturnType<typeof client.suppression.blocks.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.suppression.blocks.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.suppression.blocks.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetSuppressionBlocksKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.suppression.blocks.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.suppression.blocks.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getDeleteSuppressionBlocksKey() {
  return ['suppression', '/suppression/blocks', 'DELETE'] as const
}

export function useDeleteSuppressionBlocks<
  TError = Exclude<Awaited<ReturnType<typeof client.suppression.blocks.delete>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.suppression.blocks.delete>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.suppression.blocks.delete>[0]
      options?: Parameters<typeof client.suppression.blocks.delete>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteSuppressionBlocksKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.suppression.blocks.delete>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.suppression.blocks.delete>[0]
        options?: Parameters<typeof client.suppression.blocks.delete>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.suppression.blocks.delete>[0]
            options?: Parameters<typeof client.suppression.blocks.delete>[1]
          }
        },
      ) => {
        const { data, error } = await client.suppression.blocks.delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetSuppressionBlocksEmailKey(
  params: Parameters<typeof client.suppression.blocks>[0],
) {
  return ['suppression', '/suppression/blocks/{email}', params] as const
}

export function useGetSuppressionBlocksEmail<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.suppression.blocks>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.suppression.blocks>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.suppression.blocks>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.suppression.blocks>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetSuppressionBlocksEmailKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.suppression.blocks>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.suppression.blocks(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetSuppressionBlocksEmail<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.suppression.blocks>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.suppression.blocks>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.suppression.blocks>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.suppression.blocks>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetSuppressionBlocksEmailKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.suppression.blocks>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.suppression.blocks(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getDeleteSuppressionBlocksEmailKey() {
  return ['suppression', '/suppression/blocks/{email}', 'DELETE'] as const
}

export function useDeleteSuppressionBlocksEmail<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.suppression.blocks>['delete']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.suppression.blocks>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.suppression.blocks>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.suppression.blocks>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.suppression.blocks>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteSuppressionBlocksEmailKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.suppression.blocks>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.suppression.blocks>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.suppression.blocks>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.suppression.blocks>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.suppression.blocks>['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client.suppression
          .blocks(params)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetSuppressionBouncesKey(
  options: Parameters<typeof client.suppression.bounces.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['suppression', '/suppression/bounces', keyArgs] as const
}

export function useGetSuppressionBounces<
  TError = Exclude<Awaited<ReturnType<typeof client.suppression.bounces.get>>['error'], null>,
>(options: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.suppression.bounces.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.suppression.bounces.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetSuppressionBouncesKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.suppression.bounces.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.suppression.bounces.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetSuppressionBounces<
  TError = Exclude<Awaited<ReturnType<typeof client.suppression.bounces.get>>['error'], null>,
>(options: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.suppression.bounces.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.suppression.bounces.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetSuppressionBouncesKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.suppression.bounces.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.suppression.bounces.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getDeleteSuppressionBouncesKey() {
  return ['suppression', '/suppression/bounces', 'DELETE'] as const
}

export function useDeleteSuppressionBounces<
  TError = Exclude<Awaited<ReturnType<typeof client.suppression.bounces.delete>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.suppression.bounces.delete>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.suppression.bounces.delete>[0]
      options?: Parameters<typeof client.suppression.bounces.delete>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteSuppressionBouncesKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.suppression.bounces.delete>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.suppression.bounces.delete>[0]
        options?: Parameters<typeof client.suppression.bounces.delete>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.suppression.bounces.delete>[0]
            options?: Parameters<typeof client.suppression.bounces.delete>[1]
          }
        },
      ) => {
        const { data, error } = await client.suppression.bounces.delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetSuppressionBouncesEmailKey(
  params: Parameters<typeof client.suppression.bounces>[0],
) {
  return ['suppression', '/suppression/bounces/{email}', params] as const
}

export function useGetSuppressionBouncesEmail<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.suppression.bounces>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.suppression.bounces>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.suppression.bounces>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.suppression.bounces>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetSuppressionBouncesEmailKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.suppression.bounces>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.suppression.bounces(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetSuppressionBouncesEmail<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.suppression.bounces>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.suppression.bounces>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.suppression.bounces>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.suppression.bounces>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetSuppressionBouncesEmailKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.suppression.bounces>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.suppression.bounces(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getDeleteSuppressionBouncesEmailKey() {
  return ['suppression', '/suppression/bounces/{email}', 'DELETE'] as const
}

export function useDeleteSuppressionBouncesEmail<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.suppression.bounces>['delete']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.suppression.bounces>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.suppression.bounces>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.suppression.bounces>['delete']>[0]
        options: Parameters<ReturnType<typeof client.suppression.bounces>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteSuppressionBouncesEmailKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.suppression.bounces>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.suppression.bounces>['delete']>[0]
        options: Parameters<ReturnType<typeof client.suppression.bounces>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.suppression.bounces>['delete']>[0]
            options: Parameters<ReturnType<typeof client.suppression.bounces>['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client.suppression
          .bounces(params)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetSuppressionInvalidEmailsKey(
  options?: Parameters<typeof client.suppression.invalid_emails.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['suppression', '/suppression/invalid_emails', keyArgs] as const
}

export function useGetSuppressionInvalidEmails<
  TError = Exclude<
    Awaited<ReturnType<typeof client.suppression.invalid_emails.get>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.suppression.invalid_emails.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.suppression.invalid_emails.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetSuppressionInvalidEmailsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<typeof client.suppression.invalid_emails.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.suppression.invalid_emails.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetSuppressionInvalidEmails<
  TError = Exclude<
    Awaited<ReturnType<typeof client.suppression.invalid_emails.get>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.suppression.invalid_emails.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.suppression.invalid_emails.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetSuppressionInvalidEmailsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<typeof client.suppression.invalid_emails.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.suppression.invalid_emails.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getDeleteSuppressionInvalidEmailsKey() {
  return ['suppression', '/suppression/invalid_emails', 'DELETE'] as const
}

export function useDeleteSuppressionInvalidEmails<
  TError = Exclude<
    Awaited<ReturnType<typeof client.suppression.invalid_emails.delete>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.suppression.invalid_emails.delete>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.suppression.invalid_emails.delete>[0]
      options?: Parameters<typeof client.suppression.invalid_emails.delete>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteSuppressionInvalidEmailsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.suppression.invalid_emails.delete>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.suppression.invalid_emails.delete>[0]
        options?: Parameters<typeof client.suppression.invalid_emails.delete>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.suppression.invalid_emails.delete>[0]
            options?: Parameters<typeof client.suppression.invalid_emails.delete>[1]
          }
        },
      ) => {
        const { data, error } = await client.suppression.invalid_emails.delete(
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

export function getGetSuppressionInvalidEmailsEmailKey(
  params: Parameters<typeof client.suppression.invalid_emails>[0],
) {
  return ['suppression', '/suppression/invalid_emails/{email}', params] as const
}

export function useGetSuppressionInvalidEmailsEmail<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.suppression.invalid_emails>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.suppression.invalid_emails>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.suppression.invalid_emails>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.suppression.invalid_emails>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetSuppressionInvalidEmailsEmailKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.suppression.invalid_emails>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.suppression.invalid_emails(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetSuppressionInvalidEmailsEmail<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.suppression.invalid_emails>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.suppression.invalid_emails>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.suppression.invalid_emails>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.suppression.invalid_emails>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetSuppressionInvalidEmailsEmailKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.suppression.invalid_emails>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.suppression.invalid_emails(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getDeleteSuppressionInvalidEmailsEmailKey() {
  return ['suppression', '/suppression/invalid_emails/{email}', 'DELETE'] as const
}

export function useDeleteSuppressionInvalidEmailsEmail<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.suppression.invalid_emails>['delete']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.suppression.invalid_emails>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.suppression.invalid_emails>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.suppression.invalid_emails>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.suppression.invalid_emails>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteSuppressionInvalidEmailsEmailKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.suppression.invalid_emails>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.suppression.invalid_emails>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.suppression.invalid_emails>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.suppression.invalid_emails>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.suppression.invalid_emails>['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client.suppression
          .invalid_emails(params)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetSuppressionSpamReportsKey(
  options?: Parameters<typeof client.suppression.spam_reports.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['suppression', '/suppression/spam_reports', keyArgs] as const
}

export function useGetSuppressionSpamReports<
  TError = Exclude<Awaited<ReturnType<typeof client.suppression.spam_reports.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.suppression.spam_reports.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.suppression.spam_reports.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetSuppressionSpamReportsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<typeof client.suppression.spam_reports.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.suppression.spam_reports.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetSuppressionSpamReports<
  TError = Exclude<Awaited<ReturnType<typeof client.suppression.spam_reports.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.suppression.spam_reports.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.suppression.spam_reports.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetSuppressionSpamReportsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<typeof client.suppression.spam_reports.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.suppression.spam_reports.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getDeleteSuppressionSpamReportsKey() {
  return ['suppression', '/suppression/spam_reports', 'DELETE'] as const
}

export function useDeleteSuppressionSpamReports<
  TError = Exclude<
    Awaited<ReturnType<typeof client.suppression.spam_reports.delete>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.suppression.spam_reports.delete>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.suppression.spam_reports.delete>[0]
      options?: Parameters<typeof client.suppression.spam_reports.delete>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteSuppressionSpamReportsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.suppression.spam_reports.delete>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.suppression.spam_reports.delete>[0]
        options?: Parameters<typeof client.suppression.spam_reports.delete>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.suppression.spam_reports.delete>[0]
            options?: Parameters<typeof client.suppression.spam_reports.delete>[1]
          }
        },
      ) => {
        const { data, error } = await client.suppression.spam_reports.delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetSuppressionSpamReportsEmailKey(
  params: Parameters<typeof client.suppression.spam_reports>[0],
) {
  return ['suppression', '/suppression/spam_reports/{email}', params] as const
}

export function useGetSuppressionSpamReportsEmail<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.suppression.spam_reports>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.suppression.spam_reports>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.suppression.spam_reports>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.suppression.spam_reports>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetSuppressionSpamReportsEmailKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.suppression.spam_reports>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.suppression.spam_reports(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetSuppressionSpamReportsEmail<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.suppression.spam_reports>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.suppression.spam_reports>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.suppression.spam_reports>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.suppression.spam_reports>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetSuppressionSpamReportsEmailKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.suppression.spam_reports>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.suppression.spam_reports(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getDeleteSuppressionSpamReportsEmailKey() {
  return ['suppression', '/suppression/spam_reports/{email}', 'DELETE'] as const
}

export function useDeleteSuppressionSpamReportsEmail<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.suppression.spam_reports>['delete']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.suppression.spam_reports>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.suppression.spam_reports>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.suppression.spam_reports>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.suppression.spam_reports>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteSuppressionSpamReportsEmailKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.suppression.spam_reports>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.suppression.spam_reports>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.suppression.spam_reports>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.suppression.spam_reports>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.suppression.spam_reports>['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client.suppression
          .spam_reports(params)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetSuppressionUnsubscribesKey(
  options?: Parameters<typeof client.suppression.unsubscribes.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['suppression', '/suppression/unsubscribes', keyArgs] as const
}

export function useGetSuppressionUnsubscribes<
  TError = Exclude<Awaited<ReturnType<typeof client.suppression.unsubscribes.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.suppression.unsubscribes.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.suppression.unsubscribes.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetSuppressionUnsubscribesKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<typeof client.suppression.unsubscribes.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.suppression.unsubscribes.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetSuppressionUnsubscribes<
  TError = Exclude<Awaited<ReturnType<typeof client.suppression.unsubscribes.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.suppression.unsubscribes.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.suppression.unsubscribes.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetSuppressionUnsubscribesKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<typeof client.suppression.unsubscribes.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.suppression.unsubscribes.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetTeammatesKey(options?: Parameters<typeof client.teammates.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['teammates', '/teammates', keyArgs] as const
}

export function useGetTeammates<
  TError = Exclude<Awaited<ReturnType<typeof client.teammates.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.teammates.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.teammates.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetTeammatesKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.teammates.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.teammates.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetTeammates<
  TError = Exclude<Awaited<ReturnType<typeof client.teammates.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.teammates.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.teammates.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetTeammatesKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.teammates.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.teammates.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostTeammatesKey() {
  return ['teammates', '/teammates', 'POST'] as const
}

export function usePostTeammates<
  TError = Exclude<Awaited<ReturnType<typeof client.teammates.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.teammates.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.teammates.post>[0]
      options?: Parameters<typeof client.teammates.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostTeammatesKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.teammates.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.teammates.post>[0]
        options?: Parameters<typeof client.teammates.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.teammates.post>[0]
            options?: Parameters<typeof client.teammates.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.teammates.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetTeammatesPendingKey() {
  return ['teammates', '/teammates/pending'] as const
}

export function useGetTeammatesPending<
  TError = Exclude<Awaited<ReturnType<typeof client.teammates.pending.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.teammates.pending.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.teammates.pending.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetTeammatesPendingKey() : customKey) : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.teammates.pending.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.teammates.pending.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetTeammatesPending<
  TError = Exclude<Awaited<ReturnType<typeof client.teammates.pending.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.teammates.pending.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.teammates.pending.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetTeammatesPendingKey() : customKey) : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.teammates.pending.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.teammates.pending.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getDeleteTeammatesPendingTokenKey() {
  return ['teammates', '/teammates/pending/{token}', 'DELETE'] as const
}

export function useDeleteTeammatesPendingToken<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.teammates.pending>['delete']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.teammates.pending>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.teammates.pending>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.teammates.pending>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.teammates.pending>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteTeammatesPendingTokenKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.teammates.pending>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.teammates.pending>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.teammates.pending>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.teammates.pending>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.teammates.pending>['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client.teammates.pending(params).delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostTeammatesPendingTokenResendKey() {
  return ['teammates', '/teammates/pending/{token}/resend', 'POST'] as const
}

export function usePostTeammatesPendingTokenResend<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.teammates.pending>['resend']['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.teammates.pending>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.teammates.pending>['resend']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.teammates.pending>['resend']['post']>[0]
        options?: Parameters<ReturnType<typeof client.teammates.pending>['resend']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostTeammatesPendingTokenResendKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.teammates.pending>['resend']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.teammates.pending>['resend']['post']>[0]
        options?: Parameters<ReturnType<typeof client.teammates.pending>['resend']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.teammates.pending>['resend']['post']>[0]
            options?: Parameters<ReturnType<typeof client.teammates.pending>['resend']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.teammates
          .pending(params)
          .resend.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetTeammatesUsernameKey(params: Parameters<typeof client.teammates>[0]) {
  return ['teammates', '/teammates/{username}', params] as const
}

export function useGetTeammatesUsername<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.teammates>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.teammates>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.teammates>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.teammates>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetTeammatesUsernameKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.teammates>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.teammates(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetTeammatesUsername<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.teammates>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.teammates>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.teammates>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.teammates>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetTeammatesUsernameKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.teammates>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.teammates(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getDeleteTeammatesUsernameKey() {
  return ['teammates', '/teammates/{username}', 'DELETE'] as const
}

export function useDeleteTeammatesUsername<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.teammates>['delete']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.teammates>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.teammates>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.teammates>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.teammates>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteTeammatesUsernameKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.teammates>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.teammates>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.teammates>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.teammates>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.teammates>['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client.teammates(params).delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPatchTeammatesUsernameKey() {
  return ['teammates', '/teammates/{username}', 'PATCH'] as const
}

export function usePatchTeammatesUsername<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.teammates>['patch']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.teammates>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.teammates>['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.teammates>['patch']>[0]
        options?: Parameters<ReturnType<typeof client.teammates>['patch']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPatchTeammatesUsernameKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.teammates>['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.teammates>['patch']>[0]
        options?: Parameters<ReturnType<typeof client.teammates>['patch']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.teammates>['patch']>[0]
            options?: Parameters<ReturnType<typeof client.teammates>['patch']>[1]
          }
        },
      ) => {
        const { data, error } = await client.teammates(params).patch(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetTemplatesKey(options: Parameters<typeof client.templates.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['templates', '/templates', keyArgs] as const
}

export function useGetTemplates<
  TError = Exclude<Awaited<ReturnType<typeof client.templates.get>>['error'], null>,
>(options: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.templates.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.templates.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetTemplatesKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.templates.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.templates.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetTemplates<
  TError = Exclude<Awaited<ReturnType<typeof client.templates.get>>['error'], null>,
>(options: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.templates.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.templates.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetTemplatesKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.templates.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.templates.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostTemplatesKey() {
  return ['templates', '/templates', 'POST'] as const
}

export function usePostTemplates<
  TError = Exclude<Awaited<ReturnType<typeof client.templates.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.templates.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.templates.post>[0]
      options?: Parameters<typeof client.templates.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostTemplatesKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.templates.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.templates.post>[0]
        options?: Parameters<typeof client.templates.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.templates.post>[0]
            options?: Parameters<typeof client.templates.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.templates.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetTemplatesTemplateIdKey(params: Parameters<typeof client.templates>[0]) {
  return ['templates', '/templates/{template_id}', params] as const
}

export function useGetTemplatesTemplateId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.templates>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.templates>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.templates>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.templates>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetTemplatesTemplateIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.templates>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.templates(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetTemplatesTemplateId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.templates>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.templates>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.templates>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.templates>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetTemplatesTemplateIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.templates>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.templates(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostTemplatesTemplateIdKey() {
  return ['templates', '/templates/{template_id}', 'POST'] as const
}

export function usePostTemplatesTemplateId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.templates>['post']>>['error'], null>,
>(
  params: Parameters<typeof client.templates>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.templates>['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.templates>['post']>[0]
        options?: Parameters<ReturnType<typeof client.templates>['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostTemplatesTemplateIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.templates>['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.templates>['post']>[0]
        options?: Parameters<ReturnType<typeof client.templates>['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.templates>['post']>[0]
            options?: Parameters<ReturnType<typeof client.templates>['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.templates(params).post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteTemplatesTemplateIdKey() {
  return ['templates', '/templates/{template_id}', 'DELETE'] as const
}

export function useDeleteTemplatesTemplateId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.templates>['delete']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.templates>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.templates>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.templates>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.templates>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteTemplatesTemplateIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.templates>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.templates>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.templates>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.templates>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.templates>['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client.templates(params).delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPatchTemplatesTemplateIdKey() {
  return ['templates', '/templates/{template_id}', 'PATCH'] as const
}

export function usePatchTemplatesTemplateId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.templates>['patch']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.templates>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.templates>['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.templates>['patch']>[0]
        options?: Parameters<ReturnType<typeof client.templates>['patch']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPatchTemplatesTemplateIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.templates>['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.templates>['patch']>[0]
        options?: Parameters<ReturnType<typeof client.templates>['patch']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.templates>['patch']>[0]
            options?: Parameters<ReturnType<typeof client.templates>['patch']>[1]
          }
        },
      ) => {
        const { data, error } = await client.templates(params).patch(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostTemplatesTemplateIdVersionsKey() {
  return ['templates', '/templates/{template_id}/versions', 'POST'] as const
}

export function usePostTemplatesTemplateIdVersions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.templates>['versions']['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.templates>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.templates>['versions']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.templates>['versions']['post']>[0]
        options?: Parameters<ReturnType<typeof client.templates>['versions']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostTemplatesTemplateIdVersionsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.templates>['versions']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.templates>['versions']['post']>[0]
        options?: Parameters<ReturnType<typeof client.templates>['versions']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.templates>['versions']['post']>[0]
            options?: Parameters<ReturnType<typeof client.templates>['versions']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.templates(params).versions.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetTemplatesTemplateIdVersionsVersionIdKey(
  params: Parameters<typeof client.templates>[0],
  params2: Parameters<ReturnType<typeof client.templates>['versions']>[0],
) {
  return ['templates', '/templates/{template_id}/versions/{version_id}', params, params2] as const
}

export function useGetTemplatesTemplateIdVersionsVersionId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.templates>['versions']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.templates>[0],
  params2: Parameters<ReturnType<typeof client.templates>['versions']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.templates>['versions']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<ReturnType<typeof client.templates>['versions']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetTemplatesTemplateIdVersionsVersionIdKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.templates>['versions']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.templates(params).versions(params2).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetTemplatesTemplateIdVersionsVersionId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.templates>['versions']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.templates>[0],
  params2: Parameters<ReturnType<typeof client.templates>['versions']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.templates>['versions']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<ReturnType<typeof client.templates>['versions']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetTemplatesTemplateIdVersionsVersionIdKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.templates>['versions']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.templates(params).versions(params2).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getDeleteTemplatesTemplateIdVersionsVersionIdKey() {
  return ['templates', '/templates/{template_id}/versions/{version_id}', 'DELETE'] as const
}

export function useDeleteTemplatesTemplateIdVersionsVersionId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.templates>['versions']>['delete']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.templates>[0],
  params2: Parameters<ReturnType<typeof client.templates>['versions']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.templates>['versions']>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<ReturnType<typeof client.templates>['versions']>['delete']>[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.templates>['versions']>['delete']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteTemplatesTemplateIdVersionsVersionIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.templates>['versions']>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<ReturnType<typeof client.templates>['versions']>['delete']>[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.templates>['versions']>['delete']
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
              ReturnType<ReturnType<typeof client.templates>['versions']>['delete']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.templates>['versions']>['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .templates(params)
          .versions(params2)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPatchTemplatesTemplateIdVersionsVersionIdKey() {
  return ['templates', '/templates/{template_id}/versions/{version_id}', 'PATCH'] as const
}

export function usePatchTemplatesTemplateIdVersionsVersionId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.templates>['versions']>['patch']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.templates>[0],
  params2: Parameters<ReturnType<typeof client.templates>['versions']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.templates>['versions']>['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<ReturnType<typeof client.templates>['versions']>['patch']>[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.templates>['versions']>['patch']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPatchTemplatesTemplateIdVersionsVersionIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.templates>['versions']>['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<ReturnType<typeof client.templates>['versions']>['patch']>[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.templates>['versions']>['patch']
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
              ReturnType<ReturnType<typeof client.templates>['versions']>['patch']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.templates>['versions']>['patch']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .templates(params)
          .versions(params2)
          .patch(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostTemplatesTemplateIdVersionsVersionIdActivateKey() {
  return ['templates', '/templates/{template_id}/versions/{version_id}/activate', 'POST'] as const
}

export function usePostTemplatesTemplateIdVersionsVersionIdActivate<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.templates>['versions']>['activate']['post']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.templates>[0],
  params2: Parameters<ReturnType<typeof client.templates>['versions']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.templates>['versions']>['activate']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<ReturnType<typeof client.templates>['versions']>['activate']['post']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.templates>['versions']>['activate']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostTemplatesTemplateIdVersionsVersionIdActivateKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.templates>['versions']>['activate']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<ReturnType<typeof client.templates>['versions']>['activate']['post']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.templates>['versions']>['activate']['post']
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
              ReturnType<ReturnType<typeof client.templates>['versions']>['activate']['post']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.templates>['versions']>['activate']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .templates(params)
          .versions(params2)
          .activate.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetTrackingSettingsKey() {
  return ['tracking_settings', '/tracking_settings'] as const
}

export function useGetTrackingSettings<
  TError = Exclude<Awaited<ReturnType<typeof client.tracking_settings.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.tracking_settings.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.tracking_settings.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetTrackingSettingsKey() : customKey) : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.tracking_settings.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.tracking_settings.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetTrackingSettings<
  TError = Exclude<Awaited<ReturnType<typeof client.tracking_settings.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.tracking_settings.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.tracking_settings.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetTrackingSettingsKey() : customKey) : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.tracking_settings.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.tracking_settings.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetTrackingSettingsClickKey() {
  return ['tracking_settings', '/tracking_settings/click'] as const
}

export function useGetTrackingSettingsClick<
  TError = Exclude<Awaited<ReturnType<typeof client.tracking_settings.click.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.tracking_settings.click.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.tracking_settings.click.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetTrackingSettingsClickKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<typeof client.tracking_settings.click.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.tracking_settings.click.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetTrackingSettingsClick<
  TError = Exclude<Awaited<ReturnType<typeof client.tracking_settings.click.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.tracking_settings.click.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.tracking_settings.click.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetTrackingSettingsClickKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<typeof client.tracking_settings.click.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.tracking_settings.click.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPatchTrackingSettingsClickKey() {
  return ['tracking_settings', '/tracking_settings/click', 'PATCH'] as const
}

export function usePatchTrackingSettingsClick<
  TError = Exclude<Awaited<ReturnType<typeof client.tracking_settings.click.patch>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.tracking_settings.click.patch>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.tracking_settings.click.patch>[0]
      options?: Parameters<typeof client.tracking_settings.click.patch>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPatchTrackingSettingsClickKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.tracking_settings.click.patch>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.tracking_settings.click.patch>[0]
        options?: Parameters<typeof client.tracking_settings.click.patch>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.tracking_settings.click.patch>[0]
            options?: Parameters<typeof client.tracking_settings.click.patch>[1]
          }
        },
      ) => {
        const { data, error } = await client.tracking_settings.click.patch(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetTrackingSettingsGoogleAnalyticsKey() {
  return ['tracking_settings', '/tracking_settings/google_analytics'] as const
}

export function useGetTrackingSettingsGoogleAnalytics<
  TError = Exclude<
    Awaited<ReturnType<typeof client.tracking_settings.google_analytics.get>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.tracking_settings.google_analytics.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.tracking_settings.google_analytics.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetTrackingSettingsGoogleAnalyticsKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<typeof client.tracking_settings.google_analytics.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.tracking_settings.google_analytics.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetTrackingSettingsGoogleAnalytics<
  TError = Exclude<
    Awaited<ReturnType<typeof client.tracking_settings.google_analytics.get>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.tracking_settings.google_analytics.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.tracking_settings.google_analytics.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetTrackingSettingsGoogleAnalyticsKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<typeof client.tracking_settings.google_analytics.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.tracking_settings.google_analytics.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPatchTrackingSettingsGoogleAnalyticsKey() {
  return ['tracking_settings', '/tracking_settings/google_analytics', 'PATCH'] as const
}

export function usePatchTrackingSettingsGoogleAnalytics<
  TError = Exclude<
    Awaited<ReturnType<typeof client.tracking_settings.google_analytics.patch>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.tracking_settings.google_analytics.patch>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.tracking_settings.google_analytics.patch>[0]
      options?: Parameters<typeof client.tracking_settings.google_analytics.patch>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPatchTrackingSettingsGoogleAnalyticsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.tracking_settings.google_analytics.patch>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.tracking_settings.google_analytics.patch>[0]
        options?: Parameters<typeof client.tracking_settings.google_analytics.patch>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.tracking_settings.google_analytics.patch>[0]
            options?: Parameters<typeof client.tracking_settings.google_analytics.patch>[1]
          }
        },
      ) => {
        const { data, error } = await client.tracking_settings.google_analytics.patch(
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

export function getGetTrackingSettingsOpenKey() {
  return ['tracking_settings', '/tracking_settings/open'] as const
}

export function useGetTrackingSettingsOpen<
  TError = Exclude<Awaited<ReturnType<typeof client.tracking_settings.open.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.tracking_settings.open.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.tracking_settings.open.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetTrackingSettingsOpenKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<typeof client.tracking_settings.open.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.tracking_settings.open.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetTrackingSettingsOpen<
  TError = Exclude<Awaited<ReturnType<typeof client.tracking_settings.open.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.tracking_settings.open.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.tracking_settings.open.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetTrackingSettingsOpenKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<typeof client.tracking_settings.open.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.tracking_settings.open.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPatchTrackingSettingsOpenKey() {
  return ['tracking_settings', '/tracking_settings/open', 'PATCH'] as const
}

export function usePatchTrackingSettingsOpen<
  TError = Exclude<Awaited<ReturnType<typeof client.tracking_settings.open.patch>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.tracking_settings.open.patch>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.tracking_settings.open.patch>[0]
      options?: Parameters<typeof client.tracking_settings.open.patch>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPatchTrackingSettingsOpenKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.tracking_settings.open.patch>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.tracking_settings.open.patch>[0]
        options?: Parameters<typeof client.tracking_settings.open.patch>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.tracking_settings.open.patch>[0]
            options?: Parameters<typeof client.tracking_settings.open.patch>[1]
          }
        },
      ) => {
        const { data, error } = await client.tracking_settings.open.patch(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetTrackingSettingsSubscriptionKey() {
  return ['tracking_settings', '/tracking_settings/subscription'] as const
}

export function useGetTrackingSettingsSubscription<
  TError = Exclude<
    Awaited<ReturnType<typeof client.tracking_settings.subscription.get>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.tracking_settings.subscription.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.tracking_settings.subscription.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetTrackingSettingsSubscriptionKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<typeof client.tracking_settings.subscription.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.tracking_settings.subscription.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetTrackingSettingsSubscription<
  TError = Exclude<
    Awaited<ReturnType<typeof client.tracking_settings.subscription.get>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.tracking_settings.subscription.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.tracking_settings.subscription.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetTrackingSettingsSubscriptionKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<typeof client.tracking_settings.subscription.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.tracking_settings.subscription.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPatchTrackingSettingsSubscriptionKey() {
  return ['tracking_settings', '/tracking_settings/subscription', 'PATCH'] as const
}

export function usePatchTrackingSettingsSubscription<
  TError = Exclude<
    Awaited<ReturnType<typeof client.tracking_settings.subscription.patch>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.tracking_settings.subscription.patch>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.tracking_settings.subscription.patch>[0]
      options?: Parameters<typeof client.tracking_settings.subscription.patch>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPatchTrackingSettingsSubscriptionKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.tracking_settings.subscription.patch>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.tracking_settings.subscription.patch>[0]
        options?: Parameters<typeof client.tracking_settings.subscription.patch>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.tracking_settings.subscription.patch>[0]
            options?: Parameters<typeof client.tracking_settings.subscription.patch>[1]
          }
        },
      ) => {
        const { data, error } = await client.tracking_settings.subscription.patch(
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

export function getGetUserAccountKey() {
  return ['user', '/user/account'] as const
}

export function useGetUserAccount<
  TError = Exclude<Awaited<ReturnType<typeof client.user.account.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.user.account.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.user.account.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetUserAccountKey() : customKey) : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.user.account.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.user.account.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetUserAccount<
  TError = Exclude<Awaited<ReturnType<typeof client.user.account.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.user.account.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.user.account.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetUserAccountKey() : customKey) : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.user.account.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.user.account.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetUserCreditsKey() {
  return ['user', '/user/credits'] as const
}

export function useGetUserCredits<
  TError = Exclude<Awaited<ReturnType<typeof client.user.credits.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.user.credits.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.user.credits.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetUserCreditsKey() : customKey) : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.user.credits.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.user.credits.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetUserCredits<
  TError = Exclude<Awaited<ReturnType<typeof client.user.credits.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.user.credits.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.user.credits.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetUserCreditsKey() : customKey) : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.user.credits.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.user.credits.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetUserEmailKey() {
  return ['user', '/user/email'] as const
}

export function useGetUserEmail<
  TError = Exclude<Awaited<ReturnType<typeof client.user.email.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.user.email.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.user.email.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetUserEmailKey() : customKey) : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.user.email.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.user.email.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetUserEmail<
  TError = Exclude<Awaited<ReturnType<typeof client.user.email.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.user.email.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.user.email.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetUserEmailKey() : customKey) : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.user.email.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.user.email.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutUserEmailKey() {
  return ['user', '/user/email', 'PUT'] as const
}

export function usePutUserEmail<
  TError = Exclude<Awaited<ReturnType<typeof client.user.email.put>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.user.email.put>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.user.email.put>[0]
      options?: Parameters<typeof client.user.email.put>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutUserEmailKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.user.email.put>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.user.email.put>[0]
        options?: Parameters<typeof client.user.email.put>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.user.email.put>[0]
            options?: Parameters<typeof client.user.email.put>[1]
          }
        },
      ) => {
        const { data, error } = await client.user.email.put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPutUserPasswordKey() {
  return ['user', '/user/password', 'PUT'] as const
}

export function usePutUserPassword<
  TError = Exclude<Awaited<ReturnType<typeof client.user.password.put>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.user.password.put>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.user.password.put>[0]
      options?: Parameters<typeof client.user.password.put>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutUserPasswordKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.user.password.put>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.user.password.put>[0]
        options?: Parameters<typeof client.user.password.put>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.user.password.put>[0]
            options?: Parameters<typeof client.user.password.put>[1]
          }
        },
      ) => {
        const { data, error } = await client.user.password.put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetUserProfileKey() {
  return ['user', '/user/profile'] as const
}

export function useGetUserProfile<
  TError = Exclude<Awaited<ReturnType<typeof client.user.profile.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.user.profile.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.user.profile.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetUserProfileKey() : customKey) : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.user.profile.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.user.profile.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetUserProfile<
  TError = Exclude<Awaited<ReturnType<typeof client.user.profile.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.user.profile.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.user.profile.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetUserProfileKey() : customKey) : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.user.profile.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.user.profile.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPatchUserProfileKey() {
  return ['user', '/user/profile', 'PATCH'] as const
}

export function usePatchUserProfile<
  TError = Exclude<Awaited<ReturnType<typeof client.user.profile.patch>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.user.profile.patch>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.user.profile.patch>[0]
      options?: Parameters<typeof client.user.profile.patch>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPatchUserProfileKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.user.profile.patch>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.user.profile.patch>[0]
        options?: Parameters<typeof client.user.profile.patch>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.user.profile.patch>[0]
            options?: Parameters<typeof client.user.profile.patch>[1]
          }
        },
      ) => {
        const { data, error } = await client.user.profile.patch(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetUserScheduledSendsKey() {
  return ['user', '/user/scheduled_sends'] as const
}

export function useGetUserScheduledSends<
  TError = Exclude<Awaited<ReturnType<typeof client.user.scheduled_sends.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.user.scheduled_sends.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.user.scheduled_sends.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetUserScheduledSendsKey() : customKey) : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.user.scheduled_sends.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.user.scheduled_sends.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetUserScheduledSends<
  TError = Exclude<Awaited<ReturnType<typeof client.user.scheduled_sends.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.user.scheduled_sends.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.user.scheduled_sends.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetUserScheduledSendsKey() : customKey) : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.user.scheduled_sends.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.user.scheduled_sends.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostUserScheduledSendsKey() {
  return ['user', '/user/scheduled_sends', 'POST'] as const
}

export function usePostUserScheduledSends<
  TError = Exclude<Awaited<ReturnType<typeof client.user.scheduled_sends.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.user.scheduled_sends.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.user.scheduled_sends.post>[0]
      options?: Parameters<typeof client.user.scheduled_sends.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostUserScheduledSendsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.user.scheduled_sends.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.user.scheduled_sends.post>[0]
        options?: Parameters<typeof client.user.scheduled_sends.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.user.scheduled_sends.post>[0]
            options?: Parameters<typeof client.user.scheduled_sends.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.user.scheduled_sends.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetUserScheduledSendsBatchIdKey(
  params: Parameters<typeof client.user.scheduled_sends>[0],
) {
  return ['user', '/user/scheduled_sends/{batch_id}', params] as const
}

export function useGetUserScheduledSendsBatchId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.user.scheduled_sends>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.user.scheduled_sends>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.user.scheduled_sends>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.user.scheduled_sends>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetUserScheduledSendsBatchIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.user.scheduled_sends>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.user.scheduled_sends(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetUserScheduledSendsBatchId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.user.scheduled_sends>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.user.scheduled_sends>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.user.scheduled_sends>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.user.scheduled_sends>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetUserScheduledSendsBatchIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.user.scheduled_sends>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.user.scheduled_sends(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getDeleteUserScheduledSendsBatchIdKey() {
  return ['user', '/user/scheduled_sends/{batch_id}', 'DELETE'] as const
}

export function useDeleteUserScheduledSendsBatchId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.user.scheduled_sends>['delete']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.user.scheduled_sends>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.user.scheduled_sends>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.user.scheduled_sends>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.user.scheduled_sends>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteUserScheduledSendsBatchIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.user.scheduled_sends>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.user.scheduled_sends>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.user.scheduled_sends>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.user.scheduled_sends>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.user.scheduled_sends>['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client.user
          .scheduled_sends(params)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPatchUserScheduledSendsBatchIdKey() {
  return ['user', '/user/scheduled_sends/{batch_id}', 'PATCH'] as const
}

export function usePatchUserScheduledSendsBatchId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.user.scheduled_sends>['patch']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.user.scheduled_sends>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.user.scheduled_sends>['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.user.scheduled_sends>['patch']>[0]
        options?: Parameters<ReturnType<typeof client.user.scheduled_sends>['patch']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPatchUserScheduledSendsBatchIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.user.scheduled_sends>['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.user.scheduled_sends>['patch']>[0]
        options?: Parameters<ReturnType<typeof client.user.scheduled_sends>['patch']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.user.scheduled_sends>['patch']>[0]
            options?: Parameters<ReturnType<typeof client.user.scheduled_sends>['patch']>[1]
          }
        },
      ) => {
        const { data, error } = await client.user
          .scheduled_sends(params)
          .patch(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetUserSettingsEnforcedTlsKey() {
  return ['user', '/user/settings/enforced_tls'] as const
}

export function useGetUserSettingsEnforcedTls<
  TError = Exclude<
    Awaited<ReturnType<typeof client.user.settings.enforced_tls.get>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.user.settings.enforced_tls.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.user.settings.enforced_tls.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetUserSettingsEnforcedTlsKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<typeof client.user.settings.enforced_tls.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.user.settings.enforced_tls.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetUserSettingsEnforcedTls<
  TError = Exclude<
    Awaited<ReturnType<typeof client.user.settings.enforced_tls.get>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.user.settings.enforced_tls.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.user.settings.enforced_tls.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetUserSettingsEnforcedTlsKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<typeof client.user.settings.enforced_tls.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.user.settings.enforced_tls.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPatchUserSettingsEnforcedTlsKey() {
  return ['user', '/user/settings/enforced_tls', 'PATCH'] as const
}

export function usePatchUserSettingsEnforcedTls<
  TError = Exclude<
    Awaited<ReturnType<typeof client.user.settings.enforced_tls.patch>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.user.settings.enforced_tls.patch>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.user.settings.enforced_tls.patch>[0]
      options?: Parameters<typeof client.user.settings.enforced_tls.patch>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPatchUserSettingsEnforcedTlsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.user.settings.enforced_tls.patch>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.user.settings.enforced_tls.patch>[0]
        options?: Parameters<typeof client.user.settings.enforced_tls.patch>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.user.settings.enforced_tls.patch>[0]
            options?: Parameters<typeof client.user.settings.enforced_tls.patch>[1]
          }
        },
      ) => {
        const { data, error } = await client.user.settings.enforced_tls.patch(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetUserUsernameKey() {
  return ['user', '/user/username'] as const
}

export function useGetUserUsername<
  TError = Exclude<Awaited<ReturnType<typeof client.user.username.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.user.username.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.user.username.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetUserUsernameKey() : customKey) : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.user.username.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.user.username.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetUserUsername<
  TError = Exclude<Awaited<ReturnType<typeof client.user.username.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.user.username.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.user.username.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetUserUsernameKey() : customKey) : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.user.username.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.user.username.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutUserUsernameKey() {
  return ['user', '/user/username', 'PUT'] as const
}

export function usePutUserUsername<
  TError = Exclude<Awaited<ReturnType<typeof client.user.username.put>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.user.username.put>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.user.username.put>[0]
      options?: Parameters<typeof client.user.username.put>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutUserUsernameKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.user.username.put>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.user.username.put>[0]
        options?: Parameters<typeof client.user.username.put>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.user.username.put>[0]
            options?: Parameters<typeof client.user.username.put>[1]
          }
        },
      ) => {
        const { data, error } = await client.user.username.put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetUserWebhooksEventSettingsKey() {
  return ['user', '/user/webhooks/event/settings'] as const
}

export function useGetUserWebhooksEventSettings<
  TError = Exclude<
    Awaited<ReturnType<typeof client.user.webhooks.event.settings.get>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.user.webhooks.event.settings.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.user.webhooks.event.settings.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetUserWebhooksEventSettingsKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<typeof client.user.webhooks.event.settings.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.user.webhooks.event.settings.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetUserWebhooksEventSettings<
  TError = Exclude<
    Awaited<ReturnType<typeof client.user.webhooks.event.settings.get>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.user.webhooks.event.settings.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.user.webhooks.event.settings.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetUserWebhooksEventSettingsKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<typeof client.user.webhooks.event.settings.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.user.webhooks.event.settings.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPatchUserWebhooksEventSettingsKey() {
  return ['user', '/user/webhooks/event/settings', 'PATCH'] as const
}

export function usePatchUserWebhooksEventSettings<
  TError = Exclude<
    Awaited<ReturnType<typeof client.user.webhooks.event.settings.patch>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.user.webhooks.event.settings.patch>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.user.webhooks.event.settings.patch>[0]
      options?: Parameters<typeof client.user.webhooks.event.settings.patch>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPatchUserWebhooksEventSettingsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.user.webhooks.event.settings.patch>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.user.webhooks.event.settings.patch>[0]
        options?: Parameters<typeof client.user.webhooks.event.settings.patch>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.user.webhooks.event.settings.patch>[0]
            options?: Parameters<typeof client.user.webhooks.event.settings.patch>[1]
          }
        },
      ) => {
        const { data, error } = await client.user.webhooks.event.settings.patch(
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

export function getGetUserWebhooksEventSettingsSignedKey() {
  return ['user', '/user/webhooks/event/settings/signed'] as const
}

export function useGetUserWebhooksEventSettingsSigned<
  TError = Exclude<
    Awaited<ReturnType<typeof client.user.webhooks.event.settings.signed.get>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.user.webhooks.event.settings.signed.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.user.webhooks.event.settings.signed.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetUserWebhooksEventSettingsSignedKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<typeof client.user.webhooks.event.settings.signed.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.user.webhooks.event.settings.signed.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetUserWebhooksEventSettingsSigned<
  TError = Exclude<
    Awaited<ReturnType<typeof client.user.webhooks.event.settings.signed.get>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.user.webhooks.event.settings.signed.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.user.webhooks.event.settings.signed.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetUserWebhooksEventSettingsSignedKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<typeof client.user.webhooks.event.settings.signed.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.user.webhooks.event.settings.signed.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPatchUserWebhooksEventSettingsSignedKey() {
  return ['user', '/user/webhooks/event/settings/signed', 'PATCH'] as const
}

export function usePatchUserWebhooksEventSettingsSigned<
  TError = Exclude<
    Awaited<ReturnType<typeof client.user.webhooks.event.settings.signed.patch>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.user.webhooks.event.settings.signed.patch>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.user.webhooks.event.settings.signed.patch>[0]
      options?: Parameters<typeof client.user.webhooks.event.settings.signed.patch>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPatchUserWebhooksEventSettingsSignedKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.user.webhooks.event.settings.signed.patch>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.user.webhooks.event.settings.signed.patch>[0]
        options?: Parameters<typeof client.user.webhooks.event.settings.signed.patch>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.user.webhooks.event.settings.signed.patch>[0]
            options?: Parameters<typeof client.user.webhooks.event.settings.signed.patch>[1]
          }
        },
      ) => {
        const { data, error } = await client.user.webhooks.event.settings.signed.patch(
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

export function getPostUserWebhooksEventTestKey() {
  return ['user', '/user/webhooks/event/test', 'POST'] as const
}

export function usePostUserWebhooksEventTest<
  TError = Exclude<Awaited<ReturnType<typeof client.user.webhooks.event.test.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.user.webhooks.event.test.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.user.webhooks.event.test.post>[0]
      options?: Parameters<typeof client.user.webhooks.event.test.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostUserWebhooksEventTestKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.user.webhooks.event.test.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.user.webhooks.event.test.post>[0]
        options?: Parameters<typeof client.user.webhooks.event.test.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.user.webhooks.event.test.post>[0]
            options?: Parameters<typeof client.user.webhooks.event.test.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.user.webhooks.event.test.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetUserWebhooksParseSettingsKey() {
  return ['user', '/user/webhooks/parse/settings'] as const
}

export function useGetUserWebhooksParseSettings<
  TError = Exclude<
    Awaited<ReturnType<typeof client.user.webhooks.parse.settings.get>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.user.webhooks.parse.settings.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.user.webhooks.parse.settings.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetUserWebhooksParseSettingsKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<typeof client.user.webhooks.parse.settings.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.user.webhooks.parse.settings.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetUserWebhooksParseSettings<
  TError = Exclude<
    Awaited<ReturnType<typeof client.user.webhooks.parse.settings.get>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.user.webhooks.parse.settings.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.user.webhooks.parse.settings.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetUserWebhooksParseSettingsKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<typeof client.user.webhooks.parse.settings.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.user.webhooks.parse.settings.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostUserWebhooksParseSettingsKey() {
  return ['user', '/user/webhooks/parse/settings', 'POST'] as const
}

export function usePostUserWebhooksParseSettings<
  TError = Exclude<
    Awaited<ReturnType<typeof client.user.webhooks.parse.settings.post>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.user.webhooks.parse.settings.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.user.webhooks.parse.settings.post>[0]
      options?: Parameters<typeof client.user.webhooks.parse.settings.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostUserWebhooksParseSettingsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.user.webhooks.parse.settings.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.user.webhooks.parse.settings.post>[0]
        options?: Parameters<typeof client.user.webhooks.parse.settings.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.user.webhooks.parse.settings.post>[0]
            options?: Parameters<typeof client.user.webhooks.parse.settings.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.user.webhooks.parse.settings.post(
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

export function getGetUserWebhooksParseSettingsHostnameKey(
  params: Parameters<typeof client.user.webhooks.parse.settings>[0],
) {
  return ['user', '/user/webhooks/parse/settings/{hostname}', params] as const
}

export function useGetUserWebhooksParseSettingsHostname<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.user.webhooks.parse.settings>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.user.webhooks.parse.settings>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.user.webhooks.parse.settings>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.user.webhooks.parse.settings>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetUserWebhooksParseSettingsHostnameKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.user.webhooks.parse.settings>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.user.webhooks.parse.settings(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetUserWebhooksParseSettingsHostname<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.user.webhooks.parse.settings>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.user.webhooks.parse.settings>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.user.webhooks.parse.settings>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.user.webhooks.parse.settings>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetUserWebhooksParseSettingsHostnameKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.user.webhooks.parse.settings>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.user.webhooks.parse.settings(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getDeleteUserWebhooksParseSettingsHostnameKey() {
  return ['user', '/user/webhooks/parse/settings/{hostname}', 'DELETE'] as const
}

export function useDeleteUserWebhooksParseSettingsHostname<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.user.webhooks.parse.settings>['delete']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.user.webhooks.parse.settings>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.user.webhooks.parse.settings>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.user.webhooks.parse.settings>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.user.webhooks.parse.settings>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteUserWebhooksParseSettingsHostnameKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.user.webhooks.parse.settings>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.user.webhooks.parse.settings>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.user.webhooks.parse.settings>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.user.webhooks.parse.settings>['delete']>[0]
            options?: Parameters<
              ReturnType<typeof client.user.webhooks.parse.settings>['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.user.webhooks.parse
          .settings(params)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPatchUserWebhooksParseSettingsHostnameKey() {
  return ['user', '/user/webhooks/parse/settings/{hostname}', 'PATCH'] as const
}

export function usePatchUserWebhooksParseSettingsHostname<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.user.webhooks.parse.settings>['patch']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.user.webhooks.parse.settings>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.user.webhooks.parse.settings>['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.user.webhooks.parse.settings>['patch']>[0]
        options?: Parameters<ReturnType<typeof client.user.webhooks.parse.settings>['patch']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPatchUserWebhooksParseSettingsHostnameKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.user.webhooks.parse.settings>['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.user.webhooks.parse.settings>['patch']>[0]
        options?: Parameters<ReturnType<typeof client.user.webhooks.parse.settings>['patch']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.user.webhooks.parse.settings>['patch']>[0]
            options?: Parameters<ReturnType<typeof client.user.webhooks.parse.settings>['patch']>[1]
          }
        },
      ) => {
        const { data, error } = await client.user.webhooks.parse
          .settings(params)
          .patch(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetUserWebhooksParseStatsKey(
  options: Parameters<typeof client.user.webhooks.parse.stats.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['user', '/user/webhooks/parse/stats', keyArgs] as const
}

export function useGetUserWebhooksParseStats<
  TError = Exclude<Awaited<ReturnType<typeof client.user.webhooks.parse.stats.get>>['error'], null>,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.user.webhooks.parse.stats.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.user.webhooks.parse.stats.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetUserWebhooksParseStatsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<typeof client.user.webhooks.parse.stats.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.user.webhooks.parse.stats.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetUserWebhooksParseStats<
  TError = Exclude<Awaited<ReturnType<typeof client.user.webhooks.parse.stats.get>>['error'], null>,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.user.webhooks.parse.stats.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.user.webhooks.parse.stats.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetUserWebhooksParseStatsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<typeof client.user.webhooks.parse.stats.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.user.webhooks.parse.stats.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostValidationsEmailKey() {
  return ['validations', '/validations/email', 'POST'] as const
}

export function usePostValidationsEmail<
  TError = Exclude<Awaited<ReturnType<typeof client.validations.email.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.validations.email.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.validations.email.post>[0]
      options?: Parameters<typeof client.validations.email.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostValidationsEmailKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.validations.email.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.validations.email.post>[0]
        options?: Parameters<typeof client.validations.email.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.validations.email.post>[0]
            options?: Parameters<typeof client.validations.email.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.validations.email.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetVerifiedSendersKey(
  options?: Parameters<typeof client.verified_senders.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['verified_senders', '/verified_senders', keyArgs] as const
}

export function useGetVerifiedSenders<
  TError = Exclude<Awaited<ReturnType<typeof client.verified_senders.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.verified_senders.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.verified_senders.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetVerifiedSendersKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.verified_senders.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.verified_senders.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetVerifiedSenders<
  TError = Exclude<Awaited<ReturnType<typeof client.verified_senders.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.verified_senders.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.verified_senders.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetVerifiedSendersKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.verified_senders.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.verified_senders.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostVerifiedSendersKey() {
  return ['verified_senders', '/verified_senders', 'POST'] as const
}

export function usePostVerifiedSenders<
  TError = Exclude<Awaited<ReturnType<typeof client.verified_senders.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.verified_senders.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.verified_senders.post>[0]
      options?: Parameters<typeof client.verified_senders.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostVerifiedSendersKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.verified_senders.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.verified_senders.post>[0]
        options?: Parameters<typeof client.verified_senders.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.verified_senders.post>[0]
            options?: Parameters<typeof client.verified_senders.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.verified_senders.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetVerifiedSendersDomainsKey() {
  return ['verified_senders', '/verified_senders/domains'] as const
}

export function useGetVerifiedSendersDomains<
  TError = Exclude<Awaited<ReturnType<typeof client.verified_senders.domains.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.verified_senders.domains.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.verified_senders.domains.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetVerifiedSendersDomainsKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<typeof client.verified_senders.domains.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.verified_senders.domains.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetVerifiedSendersDomains<
  TError = Exclude<Awaited<ReturnType<typeof client.verified_senders.domains.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.verified_senders.domains.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.verified_senders.domains.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetVerifiedSendersDomainsKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<typeof client.verified_senders.domains.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.verified_senders.domains.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostVerifiedSendersResendIdKey() {
  return ['verified_senders', '/verified_senders/resend/{id}', 'POST'] as const
}

export function usePostVerifiedSendersResendId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.verified_senders.resend>['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.verified_senders.resend>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.verified_senders.resend>['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.verified_senders.resend>['post']>[0]
        options?: Parameters<ReturnType<typeof client.verified_senders.resend>['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostVerifiedSendersResendIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.verified_senders.resend>['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.verified_senders.resend>['post']>[0]
        options?: Parameters<ReturnType<typeof client.verified_senders.resend>['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.verified_senders.resend>['post']>[0]
            options?: Parameters<ReturnType<typeof client.verified_senders.resend>['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.verified_senders
          .resend(params)
          .post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetVerifiedSendersStepsCompletedKey() {
  return ['verified_senders', '/verified_senders/steps_completed'] as const
}

export function useGetVerifiedSendersStepsCompleted<
  TError = Exclude<
    Awaited<ReturnType<typeof client.verified_senders.steps_completed.get>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.verified_senders.steps_completed.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.verified_senders.steps_completed.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetVerifiedSendersStepsCompletedKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<typeof client.verified_senders.steps_completed.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.verified_senders.steps_completed.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetVerifiedSendersStepsCompleted<
  TError = Exclude<
    Awaited<ReturnType<typeof client.verified_senders.steps_completed.get>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.verified_senders.steps_completed.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.verified_senders.steps_completed.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetVerifiedSendersStepsCompletedKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<typeof client.verified_senders.steps_completed.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.verified_senders.steps_completed.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetVerifiedSendersVerifyTokenKey(
  params: Parameters<typeof client.verified_senders.verify>[0],
) {
  return ['verified_senders', '/verified_senders/verify/{token}', params] as const
}

export function useGetVerifiedSendersVerifyToken<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.verified_senders.verify>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.verified_senders.verify>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.verified_senders.verify>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.verified_senders.verify>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetVerifiedSendersVerifyTokenKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.verified_senders.verify>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.verified_senders.verify(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetVerifiedSendersVerifyToken<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.verified_senders.verify>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.verified_senders.verify>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.verified_senders.verify>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.verified_senders.verify>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetVerifiedSendersVerifyTokenKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.verified_senders.verify>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.verified_senders.verify(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getDeleteVerifiedSendersIdKey() {
  return ['verified_senders', '/verified_senders/{id}', 'DELETE'] as const
}

export function useDeleteVerifiedSendersId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.verified_senders>['delete']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.verified_senders>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.verified_senders>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.verified_senders>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.verified_senders>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteVerifiedSendersIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.verified_senders>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.verified_senders>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.verified_senders>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.verified_senders>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.verified_senders>['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client.verified_senders(params).delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPatchVerifiedSendersIdKey() {
  return ['verified_senders', '/verified_senders/{id}', 'PATCH'] as const
}

export function usePatchVerifiedSendersId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.verified_senders>['patch']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.verified_senders>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.verified_senders>['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.verified_senders>['patch']>[0]
        options?: Parameters<ReturnType<typeof client.verified_senders>['patch']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPatchVerifiedSendersIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.verified_senders>['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.verified_senders>['patch']>[0]
        options?: Parameters<ReturnType<typeof client.verified_senders>['patch']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.verified_senders>['patch']>[0]
            options?: Parameters<ReturnType<typeof client.verified_senders>['patch']>[1]
          }
        },
      ) => {
        const { data, error } = await client.verified_senders(params).patch(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostWhitelabelDnsEmailKey() {
  return ['whitelabel', '/whitelabel/dns/email', 'POST'] as const
}

export function usePostWhitelabelDnsEmail<
  TError = Exclude<Awaited<ReturnType<typeof client.whitelabel.dns.email.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.whitelabel.dns.email.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.whitelabel.dns.email.post>[0]
      options?: Parameters<typeof client.whitelabel.dns.email.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostWhitelabelDnsEmailKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.whitelabel.dns.email.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.whitelabel.dns.email.post>[0]
        options?: Parameters<typeof client.whitelabel.dns.email.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.whitelabel.dns.email.post>[0]
            options?: Parameters<typeof client.whitelabel.dns.email.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.whitelabel.dns.email.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetWhitelabelDomainsKey(
  options?: Parameters<typeof client.whitelabel.domains.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['whitelabel', '/whitelabel/domains', keyArgs] as const
}

export function useGetWhitelabelDomains<
  TError = Exclude<Awaited<ReturnType<typeof client.whitelabel.domains.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.whitelabel.domains.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.whitelabel.domains.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetWhitelabelDomainsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.whitelabel.domains.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.whitelabel.domains.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetWhitelabelDomains<
  TError = Exclude<Awaited<ReturnType<typeof client.whitelabel.domains.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.whitelabel.domains.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.whitelabel.domains.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetWhitelabelDomainsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.whitelabel.domains.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.whitelabel.domains.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostWhitelabelDomainsKey() {
  return ['whitelabel', '/whitelabel/domains', 'POST'] as const
}

export function usePostWhitelabelDomains<
  TError = Exclude<Awaited<ReturnType<typeof client.whitelabel.domains.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.whitelabel.domains.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.whitelabel.domains.post>[0]
      options?: Parameters<typeof client.whitelabel.domains.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostWhitelabelDomainsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.whitelabel.domains.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.whitelabel.domains.post>[0]
        options?: Parameters<typeof client.whitelabel.domains.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.whitelabel.domains.post>[0]
            options?: Parameters<typeof client.whitelabel.domains.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.whitelabel.domains.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetWhitelabelDomainsDefaultKey(
  options?: Parameters<typeof client.whitelabel.domains.default.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['whitelabel', '/whitelabel/domains/default', keyArgs] as const
}

export function useGetWhitelabelDomainsDefault<
  TError = Exclude<
    Awaited<ReturnType<typeof client.whitelabel.domains.default.get>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.whitelabel.domains.default.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.whitelabel.domains.default.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetWhitelabelDomainsDefaultKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<typeof client.whitelabel.domains.default.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.whitelabel.domains.default.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetWhitelabelDomainsDefault<
  TError = Exclude<
    Awaited<ReturnType<typeof client.whitelabel.domains.default.get>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.whitelabel.domains.default.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.whitelabel.domains.default.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetWhitelabelDomainsDefaultKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<typeof client.whitelabel.domains.default.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.whitelabel.domains.default.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetWhitelabelDomainsSubuserKey(
  options: Parameters<typeof client.whitelabel.domains.subuser.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['whitelabel', '/whitelabel/domains/subuser', keyArgs] as const
}

export function useGetWhitelabelDomainsSubuser<
  TError = Exclude<
    Awaited<ReturnType<typeof client.whitelabel.domains.subuser.get>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.whitelabel.domains.subuser.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.whitelabel.domains.subuser.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetWhitelabelDomainsSubuserKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<typeof client.whitelabel.domains.subuser.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.whitelabel.domains.subuser.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetWhitelabelDomainsSubuser<
  TError = Exclude<
    Awaited<ReturnType<typeof client.whitelabel.domains.subuser.get>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.whitelabel.domains.subuser.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.whitelabel.domains.subuser.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetWhitelabelDomainsSubuserKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<typeof client.whitelabel.domains.subuser.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.whitelabel.domains.subuser.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getDeleteWhitelabelDomainsSubuserKey() {
  return ['whitelabel', '/whitelabel/domains/subuser', 'DELETE'] as const
}

export function useDeleteWhitelabelDomainsSubuser<
  TError = Exclude<
    Awaited<ReturnType<typeof client.whitelabel.domains.subuser.delete>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.whitelabel.domains.subuser.delete>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body?: Parameters<typeof client.whitelabel.domains.subuser.delete>[0]
      options?: Parameters<typeof client.whitelabel.domains.subuser.delete>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteWhitelabelDomainsSubuserKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.whitelabel.domains.subuser.delete>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<typeof client.whitelabel.domains.subuser.delete>[0]
        options?: Parameters<typeof client.whitelabel.domains.subuser.delete>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<typeof client.whitelabel.domains.subuser.delete>[0]
            options?: Parameters<typeof client.whitelabel.domains.subuser.delete>[1]
          }
        },
      ) => {
        const { data, error } = await client.whitelabel.domains.subuser.delete(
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

export function getGetWhitelabelDomainsDomainIdKey(
  params: Parameters<typeof client.whitelabel.domains>[0],
) {
  return ['whitelabel', '/whitelabel/domains/{domain_id}', params] as const
}

export function useGetWhitelabelDomainsDomainId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.whitelabel.domains>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.whitelabel.domains>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.whitelabel.domains>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.whitelabel.domains>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetWhitelabelDomainsDomainIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.whitelabel.domains>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.whitelabel.domains(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetWhitelabelDomainsDomainId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.whitelabel.domains>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.whitelabel.domains>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.whitelabel.domains>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.whitelabel.domains>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetWhitelabelDomainsDomainIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.whitelabel.domains>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.whitelabel.domains(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getDeleteWhitelabelDomainsDomainIdKey() {
  return ['whitelabel', '/whitelabel/domains/{domain_id}', 'DELETE'] as const
}

export function useDeleteWhitelabelDomainsDomainId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.whitelabel.domains>['delete']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.whitelabel.domains>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.whitelabel.domains>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.whitelabel.domains>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.whitelabel.domains>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteWhitelabelDomainsDomainIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.whitelabel.domains>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.whitelabel.domains>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.whitelabel.domains>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.whitelabel.domains>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.whitelabel.domains>['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client.whitelabel
          .domains(params)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPatchWhitelabelDomainsDomainIdKey() {
  return ['whitelabel', '/whitelabel/domains/{domain_id}', 'PATCH'] as const
}

export function usePatchWhitelabelDomainsDomainId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.whitelabel.domains>['patch']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.whitelabel.domains>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.whitelabel.domains>['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.whitelabel.domains>['patch']>[0]
        options?: Parameters<ReturnType<typeof client.whitelabel.domains>['patch']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPatchWhitelabelDomainsDomainIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.whitelabel.domains>['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.whitelabel.domains>['patch']>[0]
        options?: Parameters<ReturnType<typeof client.whitelabel.domains>['patch']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.whitelabel.domains>['patch']>[0]
            options?: Parameters<ReturnType<typeof client.whitelabel.domains>['patch']>[1]
          }
        },
      ) => {
        const { data, error } = await client.whitelabel.domains(params).patch(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostWhitelabelDomainsDomainIdSubuserKey() {
  return ['whitelabel', '/whitelabel/domains/{domain_id}/subuser', 'POST'] as const
}

export function usePostWhitelabelDomainsDomainIdSubuser<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.whitelabel.domains>['subuser']['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.whitelabel.domains>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.whitelabel.domains>['subuser']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.whitelabel.domains>['subuser']['post']>[0]
        options?: Parameters<ReturnType<typeof client.whitelabel.domains>['subuser']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostWhitelabelDomainsDomainIdSubuserKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.whitelabel.domains>['subuser']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.whitelabel.domains>['subuser']['post']>[0]
        options?: Parameters<ReturnType<typeof client.whitelabel.domains>['subuser']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.whitelabel.domains>['subuser']['post']>[0]
            options?: Parameters<ReturnType<typeof client.whitelabel.domains>['subuser']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.whitelabel
          .domains(params)
          .subuser.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostWhitelabelDomainsIdIpsKey() {
  return ['whitelabel', '/whitelabel/domains/{id}/ips', 'POST'] as const
}

export function usePostWhitelabelDomainsIdIps<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.whitelabel.domains>['ips']['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.whitelabel.domains>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.whitelabel.domains>['ips']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.whitelabel.domains>['ips']['post']>[0]
        options?: Parameters<ReturnType<typeof client.whitelabel.domains>['ips']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostWhitelabelDomainsIdIpsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.whitelabel.domains>['ips']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.whitelabel.domains>['ips']['post']>[0]
        options?: Parameters<ReturnType<typeof client.whitelabel.domains>['ips']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.whitelabel.domains>['ips']['post']>[0]
            options?: Parameters<ReturnType<typeof client.whitelabel.domains>['ips']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.whitelabel
          .domains(params)
          .ips.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteWhitelabelDomainsIdIpsIpKey() {
  return ['whitelabel', '/whitelabel/domains/{id}/ips/{ip}', 'DELETE'] as const
}

export function useDeleteWhitelabelDomainsIdIpsIp<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.whitelabel.domains>['ips']>['delete']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.whitelabel.domains>[0],
  params2: Parameters<ReturnType<typeof client.whitelabel.domains>['ips']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.whitelabel.domains>['ips']>['delete']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<ReturnType<typeof client.whitelabel.domains>['ips']>['delete']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.whitelabel.domains>['ips']>['delete']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteWhitelabelDomainsIdIpsIpKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.whitelabel.domains>['ips']>['delete']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<ReturnType<typeof client.whitelabel.domains>['ips']>['delete']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.whitelabel.domains>['ips']>['delete']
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
              ReturnType<ReturnType<typeof client.whitelabel.domains>['ips']>['delete']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.whitelabel.domains>['ips']>['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.whitelabel
          .domains(params)
          .ips(params2)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostWhitelabelDomainsIdValidateKey() {
  return ['whitelabel', '/whitelabel/domains/{id}/validate', 'POST'] as const
}

export function usePostWhitelabelDomainsIdValidate<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.whitelabel.domains>['validate']['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.whitelabel.domains>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.whitelabel.domains>['validate']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.whitelabel.domains>['validate']['post']>[0]
        options?: Parameters<ReturnType<typeof client.whitelabel.domains>['validate']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostWhitelabelDomainsIdValidateKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.whitelabel.domains>['validate']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.whitelabel.domains>['validate']['post']>[0]
        options?: Parameters<ReturnType<typeof client.whitelabel.domains>['validate']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.whitelabel.domains>['validate']['post']>[0]
            options?: Parameters<
              ReturnType<typeof client.whitelabel.domains>['validate']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.whitelabel
          .domains(params)
          .validate.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetWhitelabelIpsKey(options?: Parameters<typeof client.whitelabel.ips.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['whitelabel', '/whitelabel/ips', keyArgs] as const
}

export function useGetWhitelabelIps<
  TError = Exclude<Awaited<ReturnType<typeof client.whitelabel.ips.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.whitelabel.ips.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.whitelabel.ips.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetWhitelabelIpsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.whitelabel.ips.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.whitelabel.ips.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetWhitelabelIps<
  TError = Exclude<Awaited<ReturnType<typeof client.whitelabel.ips.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.whitelabel.ips.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.whitelabel.ips.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetWhitelabelIpsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.whitelabel.ips.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.whitelabel.ips.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostWhitelabelIpsKey() {
  return ['whitelabel', '/whitelabel/ips', 'POST'] as const
}

export function usePostWhitelabelIps<
  TError = Exclude<Awaited<ReturnType<typeof client.whitelabel.ips.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.whitelabel.ips.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.whitelabel.ips.post>[0]
      options?: Parameters<typeof client.whitelabel.ips.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostWhitelabelIpsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.whitelabel.ips.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.whitelabel.ips.post>[0]
        options?: Parameters<typeof client.whitelabel.ips.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.whitelabel.ips.post>[0]
            options?: Parameters<typeof client.whitelabel.ips.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.whitelabel.ips.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetWhitelabelIpsIdKey(params: Parameters<typeof client.whitelabel.ips>[0]) {
  return ['whitelabel', '/whitelabel/ips/{id}', params] as const
}

export function useGetWhitelabelIpsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.whitelabel.ips>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.whitelabel.ips>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.whitelabel.ips>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.whitelabel.ips>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetWhitelabelIpsIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.whitelabel.ips>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.whitelabel.ips(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetWhitelabelIpsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.whitelabel.ips>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.whitelabel.ips>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.whitelabel.ips>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.whitelabel.ips>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetWhitelabelIpsIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.whitelabel.ips>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.whitelabel.ips(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getDeleteWhitelabelIpsIdKey() {
  return ['whitelabel', '/whitelabel/ips/{id}', 'DELETE'] as const
}

export function useDeleteWhitelabelIpsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.whitelabel.ips>['delete']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.whitelabel.ips>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.whitelabel.ips>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.whitelabel.ips>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.whitelabel.ips>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteWhitelabelIpsIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.whitelabel.ips>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.whitelabel.ips>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.whitelabel.ips>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.whitelabel.ips>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.whitelabel.ips>['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client.whitelabel.ips(params).delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostWhitelabelIpsIdValidateKey() {
  return ['whitelabel', '/whitelabel/ips/{id}/validate', 'POST'] as const
}

export function usePostWhitelabelIpsIdValidate<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.whitelabel.ips>['validate']['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.whitelabel.ips>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.whitelabel.ips>['validate']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.whitelabel.ips>['validate']['post']>[0]
        options?: Parameters<ReturnType<typeof client.whitelabel.ips>['validate']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostWhitelabelIpsIdValidateKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.whitelabel.ips>['validate']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.whitelabel.ips>['validate']['post']>[0]
        options?: Parameters<ReturnType<typeof client.whitelabel.ips>['validate']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.whitelabel.ips>['validate']['post']>[0]
            options?: Parameters<ReturnType<typeof client.whitelabel.ips>['validate']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.whitelabel
          .ips(params)
          .validate.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetWhitelabelLinksKey(
  options?: Parameters<typeof client.whitelabel.links.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['whitelabel', '/whitelabel/links', keyArgs] as const
}

export function useGetWhitelabelLinks<
  TError = Exclude<Awaited<ReturnType<typeof client.whitelabel.links.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.whitelabel.links.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.whitelabel.links.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetWhitelabelLinksKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.whitelabel.links.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.whitelabel.links.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetWhitelabelLinks<
  TError = Exclude<Awaited<ReturnType<typeof client.whitelabel.links.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.whitelabel.links.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.whitelabel.links.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetWhitelabelLinksKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.whitelabel.links.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.whitelabel.links.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostWhitelabelLinksKey() {
  return ['whitelabel', '/whitelabel/links', 'POST'] as const
}

export function usePostWhitelabelLinks<
  TError = Exclude<Awaited<ReturnType<typeof client.whitelabel.links.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.whitelabel.links.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.whitelabel.links.post>[0]
      options?: Parameters<typeof client.whitelabel.links.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostWhitelabelLinksKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.whitelabel.links.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.whitelabel.links.post>[0]
        options?: Parameters<typeof client.whitelabel.links.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.whitelabel.links.post>[0]
            options?: Parameters<typeof client.whitelabel.links.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.whitelabel.links.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetWhitelabelLinksDefaultKey(
  options?: Parameters<typeof client.whitelabel.links.default.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['whitelabel', '/whitelabel/links/default', keyArgs] as const
}

export function useGetWhitelabelLinksDefault<
  TError = Exclude<Awaited<ReturnType<typeof client.whitelabel.links.default.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.whitelabel.links.default.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.whitelabel.links.default.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetWhitelabelLinksDefaultKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<typeof client.whitelabel.links.default.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.whitelabel.links.default.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetWhitelabelLinksDefault<
  TError = Exclude<Awaited<ReturnType<typeof client.whitelabel.links.default.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.whitelabel.links.default.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.whitelabel.links.default.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetWhitelabelLinksDefaultKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<typeof client.whitelabel.links.default.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.whitelabel.links.default.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetWhitelabelLinksSubuserKey(
  options: Parameters<typeof client.whitelabel.links.subuser.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['whitelabel', '/whitelabel/links/subuser', keyArgs] as const
}

export function useGetWhitelabelLinksSubuser<
  TError = Exclude<Awaited<ReturnType<typeof client.whitelabel.links.subuser.get>>['error'], null>,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.whitelabel.links.subuser.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.whitelabel.links.subuser.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetWhitelabelLinksSubuserKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<typeof client.whitelabel.links.subuser.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.whitelabel.links.subuser.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetWhitelabelLinksSubuser<
  TError = Exclude<Awaited<ReturnType<typeof client.whitelabel.links.subuser.get>>['error'], null>,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.whitelabel.links.subuser.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.whitelabel.links.subuser.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetWhitelabelLinksSubuserKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<typeof client.whitelabel.links.subuser.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.whitelabel.links.subuser.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getDeleteWhitelabelLinksSubuserKey() {
  return ['whitelabel', '/whitelabel/links/subuser', 'DELETE'] as const
}

export function useDeleteWhitelabelLinksSubuser<
  TError = Exclude<
    Awaited<ReturnType<typeof client.whitelabel.links.subuser.delete>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.whitelabel.links.subuser.delete>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body?: Parameters<typeof client.whitelabel.links.subuser.delete>[0]
      options: Parameters<typeof client.whitelabel.links.subuser.delete>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteWhitelabelLinksSubuserKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.whitelabel.links.subuser.delete>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<typeof client.whitelabel.links.subuser.delete>[0]
        options: Parameters<typeof client.whitelabel.links.subuser.delete>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<typeof client.whitelabel.links.subuser.delete>[0]
            options: Parameters<typeof client.whitelabel.links.subuser.delete>[1]
          }
        },
      ) => {
        const { data, error } = await client.whitelabel.links.subuser.delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetWhitelabelLinksIdKey(params: Parameters<typeof client.whitelabel.links>[0]) {
  return ['whitelabel', '/whitelabel/links/{id}', params] as const
}

export function useGetWhitelabelLinksId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.whitelabel.links>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.whitelabel.links>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.whitelabel.links>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.whitelabel.links>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetWhitelabelLinksIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.whitelabel.links>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.whitelabel.links(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetWhitelabelLinksId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.whitelabel.links>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.whitelabel.links>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.whitelabel.links>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.whitelabel.links>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetWhitelabelLinksIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.whitelabel.links>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.whitelabel.links(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getDeleteWhitelabelLinksIdKey() {
  return ['whitelabel', '/whitelabel/links/{id}', 'DELETE'] as const
}

export function useDeleteWhitelabelLinksId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.whitelabel.links>['delete']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.whitelabel.links>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.whitelabel.links>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.whitelabel.links>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.whitelabel.links>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteWhitelabelLinksIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.whitelabel.links>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.whitelabel.links>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.whitelabel.links>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.whitelabel.links>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.whitelabel.links>['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client.whitelabel.links(params).delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPatchWhitelabelLinksIdKey() {
  return ['whitelabel', '/whitelabel/links/{id}', 'PATCH'] as const
}

export function usePatchWhitelabelLinksId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.whitelabel.links>['patch']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.whitelabel.links>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.whitelabel.links>['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.whitelabel.links>['patch']>[0]
        options?: Parameters<ReturnType<typeof client.whitelabel.links>['patch']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPatchWhitelabelLinksIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.whitelabel.links>['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.whitelabel.links>['patch']>[0]
        options?: Parameters<ReturnType<typeof client.whitelabel.links>['patch']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.whitelabel.links>['patch']>[0]
            options?: Parameters<ReturnType<typeof client.whitelabel.links>['patch']>[1]
          }
        },
      ) => {
        const { data, error } = await client.whitelabel.links(params).patch(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostWhitelabelLinksIdValidateKey() {
  return ['whitelabel', '/whitelabel/links/{id}/validate', 'POST'] as const
}

export function usePostWhitelabelLinksIdValidate<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.whitelabel.links>['validate']['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.whitelabel.links>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.whitelabel.links>['validate']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.whitelabel.links>['validate']['post']>[0]
        options?: Parameters<ReturnType<typeof client.whitelabel.links>['validate']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostWhitelabelLinksIdValidateKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.whitelabel.links>['validate']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.whitelabel.links>['validate']['post']>[0]
        options?: Parameters<ReturnType<typeof client.whitelabel.links>['validate']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.whitelabel.links>['validate']['post']>[0]
            options?: Parameters<ReturnType<typeof client.whitelabel.links>['validate']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.whitelabel
          .links(params)
          .validate.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostWhitelabelLinksLinkIdSubuserKey() {
  return ['whitelabel', '/whitelabel/links/{link_id}/subuser', 'POST'] as const
}

export function usePostWhitelabelLinksLinkIdSubuser<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.whitelabel.links>['subuser']['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.whitelabel.links>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.whitelabel.links>['subuser']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.whitelabel.links>['subuser']['post']>[0]
        options?: Parameters<ReturnType<typeof client.whitelabel.links>['subuser']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostWhitelabelLinksLinkIdSubuserKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.whitelabel.links>['subuser']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.whitelabel.links>['subuser']['post']>[0]
        options?: Parameters<ReturnType<typeof client.whitelabel.links>['subuser']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.whitelabel.links>['subuser']['post']>[0]
            options?: Parameters<ReturnType<typeof client.whitelabel.links>['subuser']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.whitelabel
          .links(params)
          .subuser.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}
