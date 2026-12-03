import {
  useQuery,
  useSuspenseQuery,
  useMutation,
  queryOptions,
  mutationOptions,
} from '@tanstack/preact-query'
import type {
  UseQueryOptions,
  UseSuspenseQueryOptions,
  UseMutationOptions,
  QueryClient,
} from '@tanstack/preact-query'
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

export function getAccessSettingsActivityQueryKey(
  options?: Parameters<typeof client.access_settings.activity.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['access_settings', '/access_settings/activity', keyArgs] as const
}

export function getAccessSettingsActivityQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.access_settings.activity.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.access_settings.activity.get>>['error'], null>,
>(options?: Parameters<typeof client.access_settings.activity.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.access_settings.activity.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getAccessSettingsActivityQueryKey>
  >({
    queryKey: getAccessSettingsActivityQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.access_settings.activity.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useAccessSettingsActivity<
  TData = Extract<
    Awaited<ReturnType<typeof client.access_settings.activity.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.access_settings.activity.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.access_settings.activity.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAccessSettingsActivityQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.access_settings.activity.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getAccessSettingsActivityQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseAccessSettingsActivity<
  TData = Extract<
    Awaited<ReturnType<typeof client.access_settings.activity.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.access_settings.activity.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.access_settings.activity.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAccessSettingsActivityQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.access_settings.activity.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getAccessSettingsActivityQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getAccessSettingsWhitelistQueryKey() {
  return ['access_settings', '/access_settings/whitelist'] as const
}

export function getAccessSettingsWhitelistQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.access_settings.whitelist.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.access_settings.whitelist.get>>['error'], null>,
>(options?: Parameters<typeof client.access_settings.whitelist.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.access_settings.whitelist.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getAccessSettingsWhitelistQueryKey>
  >({
    queryKey: getAccessSettingsWhitelistQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.access_settings.whitelist.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useAccessSettingsWhitelist<
  TData = Extract<
    Awaited<ReturnType<typeof client.access_settings.whitelist.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.access_settings.whitelist.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.access_settings.whitelist.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAccessSettingsWhitelistQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.access_settings.whitelist.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getAccessSettingsWhitelistQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseAccessSettingsWhitelist<
  TData = Extract<
    Awaited<ReturnType<typeof client.access_settings.whitelist.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.access_settings.whitelist.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.access_settings.whitelist.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAccessSettingsWhitelistQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.access_settings.whitelist.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getAccessSettingsWhitelistQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostAccessSettingsWhitelistMutationKey() {
  return ['access_settings', '/access_settings/whitelist', 'POST'] as const
}

export function getPostAccessSettingsWhitelistMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.access_settings.whitelist.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.access_settings.whitelist.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.access_settings.whitelist.post>[0]
      options?: Parameters<typeof client.access_settings.whitelist.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAccessSettingsWhitelistMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.access_settings.whitelist.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostAccessSettingsWhitelist<
  TError = Exclude<
    Awaited<ReturnType<typeof client.access_settings.whitelist.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.access_settings.whitelist.post>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<typeof client.access_settings.whitelist.post>[0]
          options?: Parameters<typeof client.access_settings.whitelist.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostAccessSettingsWhitelistMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDeleteAccessSettingsWhitelistMutationKey() {
  return ['access_settings', '/access_settings/whitelist', 'DELETE'] as const
}

export function getDeleteAccessSettingsWhitelistMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.access_settings.whitelist.delete>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.access_settings.whitelist.delete>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.access_settings.whitelist.delete>[0]
      options?: Parameters<typeof client.access_settings.whitelist.delete>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteAccessSettingsWhitelistMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.access_settings.whitelist.delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteAccessSettingsWhitelist<
  TError = Exclude<
    Awaited<ReturnType<typeof client.access_settings.whitelist.delete>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.access_settings.whitelist.delete>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<typeof client.access_settings.whitelist.delete>[0]
          options?: Parameters<typeof client.access_settings.whitelist.delete>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteAccessSettingsWhitelistMutationOptions<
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

export function getAccessSettingsWhitelistRuleIdQueryKey(
  params: Parameters<typeof client.access_settings.whitelist>[0],
) {
  return ['access_settings', '/access_settings/whitelist/{rule_id}', params] as const
}

export function getAccessSettingsWhitelistRuleIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.access_settings.whitelist>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.access_settings.whitelist>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.access_settings.whitelist>[0],
  options?: Parameters<ReturnType<typeof client.access_settings.whitelist>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.access_settings.whitelist>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getAccessSettingsWhitelistRuleIdQueryKey>
  >({
    queryKey: getAccessSettingsWhitelistRuleIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.access_settings
        .whitelist(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useAccessSettingsWhitelistRuleId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.access_settings.whitelist>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.access_settings.whitelist>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.access_settings.whitelist>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.access_settings.whitelist>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAccessSettingsWhitelistRuleIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.access_settings.whitelist>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getAccessSettingsWhitelistRuleIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseAccessSettingsWhitelistRuleId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.access_settings.whitelist>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.access_settings.whitelist>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.access_settings.whitelist>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.access_settings.whitelist>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAccessSettingsWhitelistRuleIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.access_settings.whitelist>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getAccessSettingsWhitelistRuleIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getDeleteAccessSettingsWhitelistRuleIdMutationKey() {
  return ['access_settings', '/access_settings/whitelist/{rule_id}', 'DELETE'] as const
}

export function getDeleteAccessSettingsWhitelistRuleIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.access_settings.whitelist>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.access_settings.whitelist>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.access_settings.whitelist>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.access_settings.whitelist>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.access_settings.whitelist>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteAccessSettingsWhitelistRuleIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.access_settings.whitelist(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteAccessSettingsWhitelistRuleId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.access_settings.whitelist>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.access_settings.whitelist>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.access_settings.whitelist>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.access_settings.whitelist>['delete']>[0]
          options?: Parameters<ReturnType<typeof client.access_settings.whitelist>['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteAccessSettingsWhitelistRuleIdMutationOptions<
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

export function getAlertsQueryKey() {
  return ['alerts', '/alerts'] as const
}

export function getAlertsQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.alerts.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.alerts.get>>['error'], null>,
>(options?: Parameters<typeof client.alerts.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.alerts.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getAlertsQueryKey>
  >({
    queryKey: getAlertsQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.alerts.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useAlerts<
  TData = Extract<Awaited<ReturnType<typeof client.alerts.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.alerts.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.alerts.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getAlertsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.alerts.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getAlertsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseAlerts<
  TData = Extract<Awaited<ReturnType<typeof client.alerts.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.alerts.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.alerts.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getAlertsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.alerts.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getAlertsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostAlertsMutationKey() {
  return ['alerts', '/alerts', 'POST'] as const
}

export function getPostAlertsMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.alerts.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.alerts.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.alerts.post>[0]
      options?: Parameters<typeof client.alerts.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAlertsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.alerts.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostAlerts<
  TError = Exclude<Awaited<ReturnType<typeof client.alerts.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.alerts.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.alerts.post>[0]
          options?: Parameters<typeof client.alerts.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostAlertsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getAlertsAlertIdQueryKey(params: Parameters<typeof client.alerts>[0]) {
  return ['alerts', '/alerts/{alert_id}', params] as const
}

export function getAlertsAlertIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.alerts>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.alerts>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.alerts>[0],
  options?: Parameters<ReturnType<typeof client.alerts>['get']>[0],
) {
  return queryOptions<
    Extract<Awaited<ReturnType<ReturnType<typeof client.alerts>['get']>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getAlertsAlertIdQueryKey>
  >({
    queryKey: getAlertsAlertIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .alerts(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useAlertsAlertId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.alerts>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.alerts>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.alerts>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.alerts>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAlertsAlertIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.alerts>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getAlertsAlertIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseAlertsAlertId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.alerts>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.alerts>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.alerts>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.alerts>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAlertsAlertIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.alerts>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getAlertsAlertIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getDeleteAlertsAlertIdMutationKey() {
  return ['alerts', '/alerts/{alert_id}', 'DELETE'] as const
}

export function getDeleteAlertsAlertIdMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.alerts>['delete']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.alerts>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.alerts>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.alerts>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.alerts>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteAlertsAlertIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.alerts(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteAlertsAlertId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.alerts>['delete']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.alerts>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.alerts>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.alerts>['delete']>[0]
          options?: Parameters<ReturnType<typeof client.alerts>['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteAlertsAlertIdMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPatchAlertsAlertIdMutationKey() {
  return ['alerts', '/alerts/{alert_id}', 'PATCH'] as const
}

export function getPatchAlertsAlertIdMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.alerts>['patch']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.alerts>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.alerts>['patch']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.alerts>['patch']>[0]
      options?: Parameters<ReturnType<typeof client.alerts>['patch']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchAlertsAlertIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.alerts(params).patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchAlertsAlertId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.alerts>['patch']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.alerts>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.alerts>['patch']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.alerts>['patch']>[0]
          options?: Parameters<ReturnType<typeof client.alerts>['patch']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPatchAlertsAlertIdMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getApiKeysQueryKey(options?: Parameters<typeof client.api_keys.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api_keys', '/api_keys', keyArgs] as const
}

export function getApiKeysQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.api_keys.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api_keys.get>>['error'], null>,
>(options?: Parameters<typeof client.api_keys.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.api_keys.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getApiKeysQueryKey>
  >({
    queryKey: getApiKeysQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api_keys.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useApiKeys<
  TData = Extract<Awaited<ReturnType<typeof client.api_keys.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api_keys.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.api_keys.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getApiKeysQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api_keys.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getApiKeysQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseApiKeys<
  TData = Extract<Awaited<ReturnType<typeof client.api_keys.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api_keys.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.api_keys.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getApiKeysQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api_keys.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getApiKeysQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostApiKeysMutationKey() {
  return ['api_keys', '/api_keys', 'POST'] as const
}

export function getPostApiKeysMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.api_keys.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.api_keys.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.api_keys.post>[0]
      options?: Parameters<typeof client.api_keys.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiKeysMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api_keys.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiKeys<
  TError = Exclude<Awaited<ReturnType<typeof client.api_keys.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.api_keys.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.api_keys.post>[0]
          options?: Parameters<typeof client.api_keys.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostApiKeysMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getApiKeysApiKeyIdQueryKey(params: Parameters<typeof client.api_keys>[0]) {
  return ['api_keys', '/api_keys/{api_key_id}', params] as const
}

export function getApiKeysApiKeyIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api_keys>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.api_keys>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.api_keys>[0],
  options?: Parameters<ReturnType<typeof client.api_keys>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api_keys>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiKeysApiKeyIdQueryKey>
  >({
    queryKey: getApiKeysApiKeyIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .api_keys(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useApiKeysApiKeyId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api_keys>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.api_keys>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.api_keys>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api_keys>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiKeysApiKeyIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api_keys>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getApiKeysApiKeyIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseApiKeysApiKeyId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api_keys>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.api_keys>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.api_keys>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api_keys>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiKeysApiKeyIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api_keys>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getApiKeysApiKeyIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPutApiKeysApiKeyIdMutationKey() {
  return ['api_keys', '/api_keys/{api_key_id}', 'PUT'] as const
}

export function getPutApiKeysApiKeyIdMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.api_keys>['put']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.api_keys>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api_keys>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.api_keys>['put']>[0]
      options?: Parameters<ReturnType<typeof client.api_keys>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutApiKeysApiKeyIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api_keys(params).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutApiKeysApiKeyId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.api_keys>['put']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.api_keys>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api_keys>['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.api_keys>['put']>[0]
          options?: Parameters<ReturnType<typeof client.api_keys>['put']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutApiKeysApiKeyIdMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDeleteApiKeysApiKeyIdMutationKey() {
  return ['api_keys', '/api_keys/{api_key_id}', 'DELETE'] as const
}

export function getDeleteApiKeysApiKeyIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api_keys>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.api_keys>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api_keys>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.api_keys>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.api_keys>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteApiKeysApiKeyIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api_keys(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteApiKeysApiKeyId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api_keys>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.api_keys>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api_keys>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.api_keys>['delete']>[0]
          options?: Parameters<ReturnType<typeof client.api_keys>['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteApiKeysApiKeyIdMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPatchApiKeysApiKeyIdMutationKey() {
  return ['api_keys', '/api_keys/{api_key_id}', 'PATCH'] as const
}

export function getPatchApiKeysApiKeyIdMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.api_keys>['patch']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.api_keys>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api_keys>['patch']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.api_keys>['patch']>[0]
      options?: Parameters<ReturnType<typeof client.api_keys>['patch']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchApiKeysApiKeyIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api_keys(params).patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchApiKeysApiKeyId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.api_keys>['patch']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.api_keys>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api_keys>['patch']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.api_keys>['patch']>[0]
          options?: Parameters<ReturnType<typeof client.api_keys>['patch']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPatchApiKeysApiKeyIdMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getAsmGroupsQueryKey(options?: Parameters<typeof client.asm.groups.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['asm', '/asm/groups', keyArgs] as const
}

export function getAsmGroupsQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.asm.groups.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.asm.groups.get>>['error'], null>,
>(options?: Parameters<typeof client.asm.groups.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.asm.groups.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getAsmGroupsQueryKey>
  >({
    queryKey: getAsmGroupsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.asm.groups.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useAsmGroups<
  TData = Extract<Awaited<ReturnType<typeof client.asm.groups.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.asm.groups.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.asm.groups.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getAsmGroupsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.asm.groups.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getAsmGroupsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseAsmGroups<
  TData = Extract<Awaited<ReturnType<typeof client.asm.groups.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.asm.groups.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.asm.groups.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getAsmGroupsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.asm.groups.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getAsmGroupsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostAsmGroupsMutationKey() {
  return ['asm', '/asm/groups', 'POST'] as const
}

export function getPostAsmGroupsMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.asm.groups.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.asm.groups.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.asm.groups.post>[0]
      options?: Parameters<typeof client.asm.groups.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAsmGroupsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.asm.groups.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostAsmGroups<
  TError = Exclude<Awaited<ReturnType<typeof client.asm.groups.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.asm.groups.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.asm.groups.post>[0]
          options?: Parameters<typeof client.asm.groups.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostAsmGroupsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getAsmGroupsGroupIdQueryKey(params: Parameters<typeof client.asm.groups>[0]) {
  return ['asm', '/asm/groups/{group_id}', params] as const
}

export function getAsmGroupsGroupIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.asm.groups>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.asm.groups>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.asm.groups>[0],
  options?: Parameters<ReturnType<typeof client.asm.groups>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.asm.groups>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getAsmGroupsGroupIdQueryKey>
  >({
    queryKey: getAsmGroupsGroupIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.asm
        .groups(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useAsmGroupsGroupId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.asm.groups>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.asm.groups>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.asm.groups>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.asm.groups>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAsmGroupsGroupIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.asm.groups>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getAsmGroupsGroupIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseAsmGroupsGroupId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.asm.groups>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.asm.groups>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.asm.groups>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.asm.groups>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAsmGroupsGroupIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.asm.groups>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getAsmGroupsGroupIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getDeleteAsmGroupsGroupIdMutationKey() {
  return ['asm', '/asm/groups/{group_id}', 'DELETE'] as const
}

export function getDeleteAsmGroupsGroupIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.asm.groups>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.asm.groups>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.asm.groups>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.asm.groups>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.asm.groups>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteAsmGroupsGroupIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.asm.groups(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteAsmGroupsGroupId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.asm.groups>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.asm.groups>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.asm.groups>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.asm.groups>['delete']>[0]
          options?: Parameters<ReturnType<typeof client.asm.groups>['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteAsmGroupsGroupIdMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPatchAsmGroupsGroupIdMutationKey() {
  return ['asm', '/asm/groups/{group_id}', 'PATCH'] as const
}

export function getPatchAsmGroupsGroupIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.asm.groups>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.asm.groups>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.asm.groups>['patch']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.asm.groups>['patch']>[0]
      options?: Parameters<ReturnType<typeof client.asm.groups>['patch']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchAsmGroupsGroupIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.asm.groups(params).patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchAsmGroupsGroupId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.asm.groups>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.asm.groups>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.asm.groups>['patch']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.asm.groups>['patch']>[0]
          options?: Parameters<ReturnType<typeof client.asm.groups>['patch']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPatchAsmGroupsGroupIdMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getAsmGroupsGroupIdSuppressionsQueryKey(
  params: Parameters<typeof client.asm.groups>[0],
) {
  return ['asm', '/asm/groups/{group_id}/suppressions', params] as const
}

export function getAsmGroupsGroupIdSuppressionsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.asm.groups>['suppressions']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.asm.groups>['suppressions']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.asm.groups>[0],
  options?: Parameters<ReturnType<typeof client.asm.groups>['suppressions']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.asm.groups>['suppressions']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getAsmGroupsGroupIdSuppressionsQueryKey>
  >({
    queryKey: getAsmGroupsGroupIdSuppressionsQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.asm
        .groups(params)
        .suppressions.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useAsmGroupsGroupIdSuppressions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.asm.groups>['suppressions']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.asm.groups>['suppressions']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.asm.groups>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.asm.groups>['suppressions']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAsmGroupsGroupIdSuppressionsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.asm.groups>['suppressions']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getAsmGroupsGroupIdSuppressionsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseAsmGroupsGroupIdSuppressions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.asm.groups>['suppressions']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.asm.groups>['suppressions']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.asm.groups>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.asm.groups>['suppressions']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAsmGroupsGroupIdSuppressionsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.asm.groups>['suppressions']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getAsmGroupsGroupIdSuppressionsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostAsmGroupsGroupIdSuppressionsMutationKey() {
  return ['asm', '/asm/groups/{group_id}/suppressions', 'POST'] as const
}

export function getPostAsmGroupsGroupIdSuppressionsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.asm.groups>['suppressions']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.asm.groups>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.asm.groups>['suppressions']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.asm.groups>['suppressions']['post']>[0]
      options?: Parameters<ReturnType<typeof client.asm.groups>['suppressions']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAsmGroupsGroupIdSuppressionsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.asm.groups(params).suppressions.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostAsmGroupsGroupIdSuppressions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.asm.groups>['suppressions']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.asm.groups>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.asm.groups>['suppressions']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.asm.groups>['suppressions']['post']>[0]
          options?: Parameters<ReturnType<typeof client.asm.groups>['suppressions']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostAsmGroupsGroupIdSuppressionsMutationOptions<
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

export function getPostAsmGroupsGroupIdSuppressionsSearchMutationKey() {
  return ['asm', '/asm/groups/{group_id}/suppressions/search', 'POST'] as const
}

export function getPostAsmGroupsGroupIdSuppressionsSearchMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.asm.groups>['suppressions']['search']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.asm.groups>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.asm.groups>['suppressions']['search']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.asm.groups>['suppressions']['search']['post']>[0]
      options?: Parameters<
        ReturnType<typeof client.asm.groups>['suppressions']['search']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAsmGroupsGroupIdSuppressionsSearchMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.asm
        .groups(params)
        .suppressions.search.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostAsmGroupsGroupIdSuppressionsSearch<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.asm.groups>['suppressions']['search']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.asm.groups>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<typeof client.asm.groups>['suppressions']['search']['post']>
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<typeof client.asm.groups>['suppressions']['search']['post']
          >[0]
          options?: Parameters<
            ReturnType<typeof client.asm.groups>['suppressions']['search']['post']
          >[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostAsmGroupsGroupIdSuppressionsSearchMutationOptions<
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

export function getDeleteAsmGroupsGroupIdSuppressionsEmailMutationKey() {
  return ['asm', '/asm/groups/{group_id}/suppressions/{email}', 'DELETE'] as const
}

export function getDeleteAsmGroupsGroupIdSuppressionsEmailMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.asm.groups>['suppressions']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.asm.groups>[0],
  params2: Parameters<ReturnType<typeof client.asm.groups>['suppressions']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client.asm.groups>['suppressions']>['delete']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<ReturnType<typeof client.asm.groups>['suppressions']>['delete']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.asm.groups>['suppressions']>['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteAsmGroupsGroupIdSuppressionsEmailMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.asm
        .groups(params)
        .suppressions(params2)
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteAsmGroupsGroupIdSuppressionsEmail<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.asm.groups>['suppressions']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.asm.groups>[0],
  params2: Parameters<ReturnType<typeof client.asm.groups>['suppressions']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<typeof client.asm.groups>['suppressions']>['delete']>
          >,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<
            ReturnType<ReturnType<typeof client.asm.groups>['suppressions']>['delete']
          >[0]
          options?: Parameters<
            ReturnType<ReturnType<typeof client.asm.groups>['suppressions']>['delete']
          >[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteAsmGroupsGroupIdSuppressionsEmailMutationOptions<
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

export function getAsmSuppressionsQueryKey() {
  return ['asm', '/asm/suppressions'] as const
}

export function getAsmSuppressionsQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.asm.suppressions.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.asm.suppressions.get>>['error'], null>,
>(options?: Parameters<typeof client.asm.suppressions.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.asm.suppressions.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getAsmSuppressionsQueryKey>
  >({
    queryKey: getAsmSuppressionsQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.asm.suppressions.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useAsmSuppressions<
  TData = Extract<Awaited<ReturnType<typeof client.asm.suppressions.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.asm.suppressions.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.asm.suppressions.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getAsmSuppressionsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.asm.suppressions.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getAsmSuppressionsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseAsmSuppressions<
  TData = Extract<Awaited<ReturnType<typeof client.asm.suppressions.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.asm.suppressions.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.asm.suppressions.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getAsmSuppressionsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.asm.suppressions.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getAsmSuppressionsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostAsmSuppressionsGlobalMutationKey() {
  return ['asm', '/asm/suppressions/global', 'POST'] as const
}

export function getPostAsmSuppressionsGlobalMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.asm.suppressions.global.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.asm.suppressions.global.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.asm.suppressions.global.post>[0]
      options?: Parameters<typeof client.asm.suppressions.global.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAsmSuppressionsGlobalMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.asm.suppressions.global.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostAsmSuppressionsGlobal<
  TError = Exclude<Awaited<ReturnType<typeof client.asm.suppressions.global.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.asm.suppressions.global.post>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<typeof client.asm.suppressions.global.post>[0]
          options?: Parameters<typeof client.asm.suppressions.global.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostAsmSuppressionsGlobalMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getAsmSuppressionsGlobalEmailQueryKey(
  params: Parameters<typeof client.asm.suppressions.global>[0],
) {
  return ['asm', '/asm/suppressions/global/{email}', params] as const
}

export function getAsmSuppressionsGlobalEmailQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.asm.suppressions.global>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.asm.suppressions.global>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.asm.suppressions.global>[0],
  options?: Parameters<ReturnType<typeof client.asm.suppressions.global>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.asm.suppressions.global>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getAsmSuppressionsGlobalEmailQueryKey>
  >({
    queryKey: getAsmSuppressionsGlobalEmailQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.asm.suppressions
        .global(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useAsmSuppressionsGlobalEmail<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.asm.suppressions.global>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.asm.suppressions.global>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.asm.suppressions.global>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.asm.suppressions.global>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAsmSuppressionsGlobalEmailQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.asm.suppressions.global>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getAsmSuppressionsGlobalEmailQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseAsmSuppressionsGlobalEmail<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.asm.suppressions.global>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.asm.suppressions.global>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.asm.suppressions.global>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.asm.suppressions.global>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAsmSuppressionsGlobalEmailQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.asm.suppressions.global>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getAsmSuppressionsGlobalEmailQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getDeleteAsmSuppressionsGlobalEmailMutationKey() {
  return ['asm', '/asm/suppressions/global/{email}', 'DELETE'] as const
}

export function getDeleteAsmSuppressionsGlobalEmailMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.asm.suppressions.global>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.asm.suppressions.global>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.asm.suppressions.global>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.asm.suppressions.global>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.asm.suppressions.global>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteAsmSuppressionsGlobalEmailMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.asm.suppressions.global(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteAsmSuppressionsGlobalEmail<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.asm.suppressions.global>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.asm.suppressions.global>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.asm.suppressions.global>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.asm.suppressions.global>['delete']>[0]
          options?: Parameters<ReturnType<typeof client.asm.suppressions.global>['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteAsmSuppressionsGlobalEmailMutationOptions<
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

export function getAsmSuppressionsEmailQueryKey(
  params: Parameters<typeof client.asm.suppressions>[0],
) {
  return ['asm', '/asm/suppressions/{email}', params] as const
}

export function getAsmSuppressionsEmailQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.asm.suppressions>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.asm.suppressions>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.asm.suppressions>[0],
  options?: Parameters<ReturnType<typeof client.asm.suppressions>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.asm.suppressions>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getAsmSuppressionsEmailQueryKey>
  >({
    queryKey: getAsmSuppressionsEmailQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.asm
        .suppressions(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useAsmSuppressionsEmail<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.asm.suppressions>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.asm.suppressions>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.asm.suppressions>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.asm.suppressions>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAsmSuppressionsEmailQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.asm.suppressions>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getAsmSuppressionsEmailQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseAsmSuppressionsEmail<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.asm.suppressions>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.asm.suppressions>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.asm.suppressions>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.asm.suppressions>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAsmSuppressionsEmailQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.asm.suppressions>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getAsmSuppressionsEmailQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getBrowsersStatsQueryKey(options: Parameters<typeof client.browsers.stats.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['browsers', '/browsers/stats', keyArgs] as const
}

export function getBrowsersStatsQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.browsers.stats.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.browsers.stats.get>>['error'], null>,
>(options: Parameters<typeof client.browsers.stats.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.browsers.stats.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getBrowsersStatsQueryKey>
  >({
    queryKey: getBrowsersStatsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.browsers.stats.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useBrowsersStats<
  TData = Extract<Awaited<ReturnType<typeof client.browsers.stats.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.browsers.stats.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.browsers.stats.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getBrowsersStatsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.browsers.stats.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getBrowsersStatsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseBrowsersStats<
  TData = Extract<Awaited<ReturnType<typeof client.browsers.stats.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.browsers.stats.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.browsers.stats.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getBrowsersStatsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.browsers.stats.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getBrowsersStatsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getCampaignsQueryKey(options?: Parameters<typeof client.campaigns.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['campaigns', '/campaigns', keyArgs] as const
}

export function getCampaignsQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.campaigns.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.campaigns.get>>['error'], null>,
>(options?: Parameters<typeof client.campaigns.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.campaigns.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getCampaignsQueryKey>
  >({
    queryKey: getCampaignsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.campaigns.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useCampaigns<
  TData = Extract<Awaited<ReturnType<typeof client.campaigns.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.campaigns.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.campaigns.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getCampaignsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.campaigns.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getCampaignsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseCampaigns<
  TData = Extract<Awaited<ReturnType<typeof client.campaigns.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.campaigns.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.campaigns.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getCampaignsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.campaigns.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getCampaignsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostCampaignsMutationKey() {
  return ['campaigns', '/campaigns', 'POST'] as const
}

export function getPostCampaignsMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.campaigns.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.campaigns.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.campaigns.post>[0]
      options?: Parameters<typeof client.campaigns.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostCampaignsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.campaigns.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostCampaigns<
  TError = Exclude<Awaited<ReturnType<typeof client.campaigns.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.campaigns.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.campaigns.post>[0]
          options?: Parameters<typeof client.campaigns.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostCampaignsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getCampaignsCampaignIdQueryKey(params: Parameters<typeof client.campaigns>[0]) {
  return ['campaigns', '/campaigns/{campaign_id}', params] as const
}

export function getCampaignsCampaignIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.campaigns>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.campaigns>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.campaigns>[0],
  options?: Parameters<ReturnType<typeof client.campaigns>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.campaigns>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getCampaignsCampaignIdQueryKey>
  >({
    queryKey: getCampaignsCampaignIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .campaigns(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useCampaignsCampaignId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.campaigns>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.campaigns>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.campaigns>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.campaigns>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getCampaignsCampaignIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.campaigns>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getCampaignsCampaignIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseCampaignsCampaignId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.campaigns>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.campaigns>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.campaigns>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.campaigns>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getCampaignsCampaignIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.campaigns>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getCampaignsCampaignIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getDeleteCampaignsCampaignIdMutationKey() {
  return ['campaigns', '/campaigns/{campaign_id}', 'DELETE'] as const
}

export function getDeleteCampaignsCampaignIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.campaigns>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.campaigns>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.campaigns>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.campaigns>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.campaigns>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteCampaignsCampaignIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.campaigns(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteCampaignsCampaignId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.campaigns>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.campaigns>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.campaigns>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.campaigns>['delete']>[0]
          options?: Parameters<ReturnType<typeof client.campaigns>['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteCampaignsCampaignIdMutationOptions<TError, TOnMutateResult>(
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

export function getPatchCampaignsCampaignIdMutationKey() {
  return ['campaigns', '/campaigns/{campaign_id}', 'PATCH'] as const
}

export function getPatchCampaignsCampaignIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.campaigns>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.campaigns>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.campaigns>['patch']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.campaigns>['patch']>[0]
      options?: Parameters<ReturnType<typeof client.campaigns>['patch']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchCampaignsCampaignIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.campaigns(params).patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchCampaignsCampaignId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.campaigns>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.campaigns>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.campaigns>['patch']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.campaigns>['patch']>[0]
          options?: Parameters<ReturnType<typeof client.campaigns>['patch']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPatchCampaignsCampaignIdMutationOptions<TError, TOnMutateResult>(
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

export function getCampaignsCampaignIdSchedulesQueryKey(
  params: Parameters<typeof client.campaigns>[0],
) {
  return ['campaigns', '/campaigns/{campaign_id}/schedules', params] as const
}

export function getCampaignsCampaignIdSchedulesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.campaigns>['schedules']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.campaigns>['schedules']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.campaigns>[0],
  options?: Parameters<ReturnType<typeof client.campaigns>['schedules']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.campaigns>['schedules']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getCampaignsCampaignIdSchedulesQueryKey>
  >({
    queryKey: getCampaignsCampaignIdSchedulesQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .campaigns(params)
        .schedules.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useCampaignsCampaignIdSchedules<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.campaigns>['schedules']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.campaigns>['schedules']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.campaigns>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.campaigns>['schedules']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getCampaignsCampaignIdSchedulesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.campaigns>['schedules']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getCampaignsCampaignIdSchedulesQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseCampaignsCampaignIdSchedules<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.campaigns>['schedules']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.campaigns>['schedules']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.campaigns>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.campaigns>['schedules']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getCampaignsCampaignIdSchedulesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.campaigns>['schedules']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getCampaignsCampaignIdSchedulesQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostCampaignsCampaignIdSchedulesMutationKey() {
  return ['campaigns', '/campaigns/{campaign_id}/schedules', 'POST'] as const
}

export function getPostCampaignsCampaignIdSchedulesMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.campaigns>['schedules']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.campaigns>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.campaigns>['schedules']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.campaigns>['schedules']['post']>[0]
      options?: Parameters<ReturnType<typeof client.campaigns>['schedules']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostCampaignsCampaignIdSchedulesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.campaigns(params).schedules.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostCampaignsCampaignIdSchedules<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.campaigns>['schedules']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.campaigns>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.campaigns>['schedules']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.campaigns>['schedules']['post']>[0]
          options?: Parameters<ReturnType<typeof client.campaigns>['schedules']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostCampaignsCampaignIdSchedulesMutationOptions<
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

export function getDeleteCampaignsCampaignIdSchedulesMutationKey() {
  return ['campaigns', '/campaigns/{campaign_id}/schedules', 'DELETE'] as const
}

export function getDeleteCampaignsCampaignIdSchedulesMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.campaigns>['schedules']['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.campaigns>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.campaigns>['schedules']['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.campaigns>['schedules']['delete']>[0]
      options?: Parameters<ReturnType<typeof client.campaigns>['schedules']['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteCampaignsCampaignIdSchedulesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.campaigns(params).schedules.delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteCampaignsCampaignIdSchedules<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.campaigns>['schedules']['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.campaigns>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.campaigns>['schedules']['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.campaigns>['schedules']['delete']>[0]
          options?: Parameters<ReturnType<typeof client.campaigns>['schedules']['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteCampaignsCampaignIdSchedulesMutationOptions<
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

export function getPatchCampaignsCampaignIdSchedulesMutationKey() {
  return ['campaigns', '/campaigns/{campaign_id}/schedules', 'PATCH'] as const
}

export function getPatchCampaignsCampaignIdSchedulesMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.campaigns>['schedules']['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.campaigns>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.campaigns>['schedules']['patch']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.campaigns>['schedules']['patch']>[0]
      options?: Parameters<ReturnType<typeof client.campaigns>['schedules']['patch']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchCampaignsCampaignIdSchedulesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.campaigns(params).schedules.patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchCampaignsCampaignIdSchedules<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.campaigns>['schedules']['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.campaigns>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.campaigns>['schedules']['patch']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.campaigns>['schedules']['patch']>[0]
          options?: Parameters<ReturnType<typeof client.campaigns>['schedules']['patch']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPatchCampaignsCampaignIdSchedulesMutationOptions<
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

export function getPostCampaignsCampaignIdSchedulesNowMutationKey() {
  return ['campaigns', '/campaigns/{campaign_id}/schedules/now', 'POST'] as const
}

export function getPostCampaignsCampaignIdSchedulesNowMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.campaigns>['schedules']['now']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.campaigns>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.campaigns>['schedules']['now']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.campaigns>['schedules']['now']['post']>[0]
      options?: Parameters<ReturnType<typeof client.campaigns>['schedules']['now']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostCampaignsCampaignIdSchedulesNowMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.campaigns(params).schedules.now.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostCampaignsCampaignIdSchedulesNow<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.campaigns>['schedules']['now']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.campaigns>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.campaigns>['schedules']['now']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.campaigns>['schedules']['now']['post']>[0]
          options?: Parameters<ReturnType<typeof client.campaigns>['schedules']['now']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostCampaignsCampaignIdSchedulesNowMutationOptions<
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

export function getPostCampaignsCampaignIdSchedulesTestMutationKey() {
  return ['campaigns', '/campaigns/{campaign_id}/schedules/test', 'POST'] as const
}

export function getPostCampaignsCampaignIdSchedulesTestMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.campaigns>['schedules']['test']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.campaigns>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.campaigns>['schedules']['test']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.campaigns>['schedules']['test']['post']>[0]
      options?: Parameters<ReturnType<typeof client.campaigns>['schedules']['test']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostCampaignsCampaignIdSchedulesTestMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.campaigns(params).schedules.test.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostCampaignsCampaignIdSchedulesTest<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.campaigns>['schedules']['test']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.campaigns>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.campaigns>['schedules']['test']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.campaigns>['schedules']['test']['post']>[0]
          options?: Parameters<ReturnType<typeof client.campaigns>['schedules']['test']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostCampaignsCampaignIdSchedulesTestMutationOptions<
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

export function getCategoriesQueryKey(options?: Parameters<typeof client.categories.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['categories', '/categories', keyArgs] as const
}

export function getCategoriesQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.categories.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.categories.get>>['error'], null>,
>(options?: Parameters<typeof client.categories.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.categories.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getCategoriesQueryKey>
  >({
    queryKey: getCategoriesQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.categories.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useCategories<
  TData = Extract<Awaited<ReturnType<typeof client.categories.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.categories.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.categories.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getCategoriesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.categories.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getCategoriesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseCategories<
  TData = Extract<Awaited<ReturnType<typeof client.categories.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.categories.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.categories.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getCategoriesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.categories.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getCategoriesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getCategoriesStatsQueryKey(
  options: Parameters<typeof client.categories.stats.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['categories', '/categories/stats', keyArgs] as const
}

export function getCategoriesStatsQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.categories.stats.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.categories.stats.get>>['error'], null>,
>(options: Parameters<typeof client.categories.stats.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.categories.stats.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getCategoriesStatsQueryKey>
  >({
    queryKey: getCategoriesStatsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.categories.stats.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useCategoriesStats<
  TData = Extract<Awaited<ReturnType<typeof client.categories.stats.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.categories.stats.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.categories.stats.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getCategoriesStatsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.categories.stats.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getCategoriesStatsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseCategoriesStats<
  TData = Extract<Awaited<ReturnType<typeof client.categories.stats.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.categories.stats.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.categories.stats.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getCategoriesStatsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.categories.stats.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getCategoriesStatsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getCategoriesStatsSumsQueryKey(
  options: Parameters<typeof client.categories.stats.sums.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['categories', '/categories/stats/sums', keyArgs] as const
}

export function getCategoriesStatsSumsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.categories.stats.sums.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.categories.stats.sums.get>>['error'], null>,
>(options: Parameters<typeof client.categories.stats.sums.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.categories.stats.sums.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getCategoriesStatsSumsQueryKey>
  >({
    queryKey: getCategoriesStatsSumsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.categories.stats.sums.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useCategoriesStatsSums<
  TData = Extract<
    Awaited<ReturnType<typeof client.categories.stats.sums.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.categories.stats.sums.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.categories.stats.sums.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getCategoriesStatsSumsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.categories.stats.sums.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getCategoriesStatsSumsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseCategoriesStatsSums<
  TData = Extract<
    Awaited<ReturnType<typeof client.categories.stats.sums.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.categories.stats.sums.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.categories.stats.sums.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getCategoriesStatsSumsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.categories.stats.sums.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getCategoriesStatsSumsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getClientsStatsQueryKey(options: Parameters<typeof client.clients.stats.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['clients', '/clients/stats', keyArgs] as const
}

export function getClientsStatsQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.clients.stats.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.clients.stats.get>>['error'], null>,
>(options: Parameters<typeof client.clients.stats.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.clients.stats.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getClientsStatsQueryKey>
  >({
    queryKey: getClientsStatsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.clients.stats.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useClientsStats<
  TData = Extract<Awaited<ReturnType<typeof client.clients.stats.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.clients.stats.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.clients.stats.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getClientsStatsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.clients.stats.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getClientsStatsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseClientsStats<
  TData = Extract<Awaited<ReturnType<typeof client.clients.stats.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.clients.stats.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.clients.stats.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getClientsStatsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.clients.stats.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getClientsStatsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getClientsClientTypeStatsQueryKey(
  params: Parameters<typeof client.clients>[0],
  options: Parameters<ReturnType<typeof client.clients>['stats']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['clients', '/clients/{client_type}/stats', params, keyArgs] as const
}

export function getClientsClientTypeStatsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.clients>['stats']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.clients>['stats']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.clients>[0],
  options: Parameters<ReturnType<typeof client.clients>['stats']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.clients>['stats']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getClientsClientTypeStatsQueryKey>
  >({
    queryKey: getClientsClientTypeStatsQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .clients(params)
        .stats.get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useClientsClientTypeStats<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.clients>['stats']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.clients>['stats']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.clients>[0],
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.clients>['stats']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getClientsClientTypeStatsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.clients>['stats']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getClientsClientTypeStatsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseClientsClientTypeStats<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.clients>['stats']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.clients>['stats']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.clients>[0],
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.clients>['stats']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getClientsClientTypeStatsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.clients>['stats']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getClientsClientTypeStatsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getContactdbCustomFieldsQueryKey() {
  return ['contactdb', '/contactdb/custom_fields'] as const
}

export function getContactdbCustomFieldsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.contactdb.custom_fields.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.contactdb.custom_fields.get>>['error'], null>,
>(options?: Parameters<typeof client.contactdb.custom_fields.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.contactdb.custom_fields.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getContactdbCustomFieldsQueryKey>
  >({
    queryKey: getContactdbCustomFieldsQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.contactdb.custom_fields.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useContactdbCustomFields<
  TData = Extract<
    Awaited<ReturnType<typeof client.contactdb.custom_fields.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.contactdb.custom_fields.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.contactdb.custom_fields.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getContactdbCustomFieldsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.contactdb.custom_fields.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getContactdbCustomFieldsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseContactdbCustomFields<
  TData = Extract<
    Awaited<ReturnType<typeof client.contactdb.custom_fields.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.contactdb.custom_fields.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.contactdb.custom_fields.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getContactdbCustomFieldsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.contactdb.custom_fields.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getContactdbCustomFieldsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostContactdbCustomFieldsMutationKey() {
  return ['contactdb', '/contactdb/custom_fields', 'POST'] as const
}

export function getPostContactdbCustomFieldsMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.contactdb.custom_fields.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.contactdb.custom_fields.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.contactdb.custom_fields.post>[0]
      options?: Parameters<typeof client.contactdb.custom_fields.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostContactdbCustomFieldsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.contactdb.custom_fields.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostContactdbCustomFields<
  TError = Exclude<Awaited<ReturnType<typeof client.contactdb.custom_fields.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.contactdb.custom_fields.post>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<typeof client.contactdb.custom_fields.post>[0]
          options?: Parameters<typeof client.contactdb.custom_fields.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostContactdbCustomFieldsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getContactdbCustomFieldsCustomFieldIdQueryKey(
  params: Parameters<typeof client.contactdb.custom_fields>[0],
) {
  return ['contactdb', '/contactdb/custom_fields/{custom_field_id}', params] as const
}

export function getContactdbCustomFieldsCustomFieldIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.contactdb.custom_fields>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.contactdb.custom_fields>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.contactdb.custom_fields>[0],
  options?: Parameters<ReturnType<typeof client.contactdb.custom_fields>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.contactdb.custom_fields>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getContactdbCustomFieldsCustomFieldIdQueryKey>
  >({
    queryKey: getContactdbCustomFieldsCustomFieldIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.contactdb
        .custom_fields(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useContactdbCustomFieldsCustomFieldId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.contactdb.custom_fields>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.contactdb.custom_fields>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.contactdb.custom_fields>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.contactdb.custom_fields>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getContactdbCustomFieldsCustomFieldIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.contactdb.custom_fields>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getContactdbCustomFieldsCustomFieldIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseContactdbCustomFieldsCustomFieldId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.contactdb.custom_fields>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.contactdb.custom_fields>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.contactdb.custom_fields>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.contactdb.custom_fields>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getContactdbCustomFieldsCustomFieldIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.contactdb.custom_fields>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getContactdbCustomFieldsCustomFieldIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getDeleteContactdbCustomFieldsCustomFieldIdMutationKey() {
  return ['contactdb', '/contactdb/custom_fields/{custom_field_id}', 'DELETE'] as const
}

export function getDeleteContactdbCustomFieldsCustomFieldIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.contactdb.custom_fields>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.contactdb.custom_fields>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.contactdb.custom_fields>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.contactdb.custom_fields>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.contactdb.custom_fields>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteContactdbCustomFieldsCustomFieldIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.contactdb.custom_fields(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteContactdbCustomFieldsCustomFieldId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.contactdb.custom_fields>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.contactdb.custom_fields>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.contactdb.custom_fields>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.contactdb.custom_fields>['delete']>[0]
          options?: Parameters<ReturnType<typeof client.contactdb.custom_fields>['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteContactdbCustomFieldsCustomFieldIdMutationOptions<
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

export function getContactdbListsQueryKey() {
  return ['contactdb', '/contactdb/lists'] as const
}

export function getContactdbListsQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.contactdb.lists.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.contactdb.lists.get>>['error'], null>,
>(options?: Parameters<typeof client.contactdb.lists.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.contactdb.lists.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getContactdbListsQueryKey>
  >({
    queryKey: getContactdbListsQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.contactdb.lists.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useContactdbLists<
  TData = Extract<Awaited<ReturnType<typeof client.contactdb.lists.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.contactdb.lists.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.contactdb.lists.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getContactdbListsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.contactdb.lists.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getContactdbListsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseContactdbLists<
  TData = Extract<Awaited<ReturnType<typeof client.contactdb.lists.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.contactdb.lists.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.contactdb.lists.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getContactdbListsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.contactdb.lists.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getContactdbListsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostContactdbListsMutationKey() {
  return ['contactdb', '/contactdb/lists', 'POST'] as const
}

export function getPostContactdbListsMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.contactdb.lists.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.contactdb.lists.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.contactdb.lists.post>[0]
      options?: Parameters<typeof client.contactdb.lists.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostContactdbListsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.contactdb.lists.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostContactdbLists<
  TError = Exclude<Awaited<ReturnType<typeof client.contactdb.lists.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.contactdb.lists.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.contactdb.lists.post>[0]
          options?: Parameters<typeof client.contactdb.lists.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostContactdbListsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDeleteContactdbListsMutationKey() {
  return ['contactdb', '/contactdb/lists', 'DELETE'] as const
}

export function getDeleteContactdbListsMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.contactdb.lists.delete>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.contactdb.lists.delete>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.contactdb.lists.delete>[0]
      options?: Parameters<typeof client.contactdb.lists.delete>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteContactdbListsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.contactdb.lists.delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteContactdbLists<
  TError = Exclude<Awaited<ReturnType<typeof client.contactdb.lists.delete>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.contactdb.lists.delete>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.contactdb.lists.delete>[0]
          options?: Parameters<typeof client.contactdb.lists.delete>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteContactdbListsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getContactdbListsListIdQueryKey(
  params: Parameters<typeof client.contactdb.lists>[0],
  options?: Parameters<ReturnType<typeof client.contactdb.lists>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['contactdb', '/contactdb/lists/{list_id}', params, keyArgs] as const
}

export function getContactdbListsListIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.contactdb.lists>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.contactdb.lists>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.contactdb.lists>[0],
  options?: Parameters<ReturnType<typeof client.contactdb.lists>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.contactdb.lists>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getContactdbListsListIdQueryKey>
  >({
    queryKey: getContactdbListsListIdQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.contactdb
        .lists(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useContactdbListsListId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.contactdb.lists>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.contactdb.lists>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.contactdb.lists>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.contactdb.lists>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getContactdbListsListIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.contactdb.lists>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getContactdbListsListIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseContactdbListsListId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.contactdb.lists>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.contactdb.lists>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.contactdb.lists>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.contactdb.lists>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getContactdbListsListIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.contactdb.lists>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getContactdbListsListIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getDeleteContactdbListsListIdMutationKey() {
  return ['contactdb', '/contactdb/lists/{list_id}', 'DELETE'] as const
}

export function getDeleteContactdbListsListIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.contactdb.lists>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.contactdb.lists>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.contactdb.lists>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.contactdb.lists>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.contactdb.lists>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteContactdbListsListIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.contactdb.lists(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteContactdbListsListId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.contactdb.lists>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.contactdb.lists>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.contactdb.lists>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.contactdb.lists>['delete']>[0]
          options?: Parameters<ReturnType<typeof client.contactdb.lists>['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteContactdbListsListIdMutationOptions<TError, TOnMutateResult>(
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

export function getPatchContactdbListsListIdMutationKey() {
  return ['contactdb', '/contactdb/lists/{list_id}', 'PATCH'] as const
}

export function getPatchContactdbListsListIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.contactdb.lists>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.contactdb.lists>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.contactdb.lists>['patch']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.contactdb.lists>['patch']>[0]
      options: Parameters<ReturnType<typeof client.contactdb.lists>['patch']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchContactdbListsListIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.contactdb.lists(params).patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchContactdbListsListId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.contactdb.lists>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.contactdb.lists>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.contactdb.lists>['patch']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.contactdb.lists>['patch']>[0]
          options: Parameters<ReturnType<typeof client.contactdb.lists>['patch']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPatchContactdbListsListIdMutationOptions<TError, TOnMutateResult>(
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

export function getContactdbListsListIdRecipientsQueryKey(
  params: Parameters<typeof client.contactdb.lists>[0],
  options: Parameters<ReturnType<typeof client.contactdb.lists>['recipients']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['contactdb', '/contactdb/lists/{list_id}/recipients', params, keyArgs] as const
}

export function getContactdbListsListIdRecipientsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.contactdb.lists>['recipients']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.contactdb.lists>['recipients']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.contactdb.lists>[0],
  options: Parameters<ReturnType<typeof client.contactdb.lists>['recipients']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.contactdb.lists>['recipients']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getContactdbListsListIdRecipientsQueryKey>
  >({
    queryKey: getContactdbListsListIdRecipientsQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.contactdb
        .lists(params)
        .recipients.get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useContactdbListsListIdRecipients<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.contactdb.lists>['recipients']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.contactdb.lists>['recipients']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.contactdb.lists>[0],
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.contactdb.lists>['recipients']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getContactdbListsListIdRecipientsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.contactdb.lists>['recipients']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getContactdbListsListIdRecipientsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseContactdbListsListIdRecipients<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.contactdb.lists>['recipients']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.contactdb.lists>['recipients']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.contactdb.lists>[0],
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.contactdb.lists>['recipients']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getContactdbListsListIdRecipientsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.contactdb.lists>['recipients']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getContactdbListsListIdRecipientsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostContactdbListsListIdRecipientsMutationKey() {
  return ['contactdb', '/contactdb/lists/{list_id}/recipients', 'POST'] as const
}

export function getPostContactdbListsListIdRecipientsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.contactdb.lists>['recipients']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.contactdb.lists>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.contactdb.lists>['recipients']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.contactdb.lists>['recipients']['post']>[0]
      options?: Parameters<ReturnType<typeof client.contactdb.lists>['recipients']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostContactdbListsListIdRecipientsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.contactdb.lists(params).recipients.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostContactdbListsListIdRecipients<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.contactdb.lists>['recipients']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.contactdb.lists>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.contactdb.lists>['recipients']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.contactdb.lists>['recipients']['post']>[0]
          options?: Parameters<ReturnType<typeof client.contactdb.lists>['recipients']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostContactdbListsListIdRecipientsMutationOptions<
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

export function getPostContactdbListsListIdRecipientsRecipientIdMutationKey() {
  return ['contactdb', '/contactdb/lists/{list_id}/recipients/{recipient_id}', 'POST'] as const
}

export function getPostContactdbListsListIdRecipientsRecipientIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.contactdb.lists>['recipients']>['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.contactdb.lists>[0],
  params2: Parameters<ReturnType<typeof client.contactdb.lists>['recipients']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client.contactdb.lists>['recipients']>['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<ReturnType<typeof client.contactdb.lists>['recipients']>['post']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.contactdb.lists>['recipients']>['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostContactdbListsListIdRecipientsRecipientIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.contactdb
        .lists(params)
        .recipients(params2)
        .post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostContactdbListsListIdRecipientsRecipientId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.contactdb.lists>['recipients']>['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.contactdb.lists>[0],
  params2: Parameters<ReturnType<typeof client.contactdb.lists>['recipients']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<typeof client.contactdb.lists>['recipients']>['post']>
          >,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<
            ReturnType<ReturnType<typeof client.contactdb.lists>['recipients']>['post']
          >[0]
          options?: Parameters<
            ReturnType<ReturnType<typeof client.contactdb.lists>['recipients']>['post']
          >[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostContactdbListsListIdRecipientsRecipientIdMutationOptions<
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

export function getDeleteContactdbListsListIdRecipientsRecipientIdMutationKey() {
  return ['contactdb', '/contactdb/lists/{list_id}/recipients/{recipient_id}', 'DELETE'] as const
}

export function getDeleteContactdbListsListIdRecipientsRecipientIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.contactdb.lists>['recipients']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.contactdb.lists>[0],
  params2: Parameters<ReturnType<typeof client.contactdb.lists>['recipients']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client.contactdb.lists>['recipients']>['delete']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<ReturnType<typeof client.contactdb.lists>['recipients']>['delete']
      >[0]
      options: Parameters<
        ReturnType<ReturnType<typeof client.contactdb.lists>['recipients']>['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteContactdbListsListIdRecipientsRecipientIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.contactdb
        .lists(params)
        .recipients(params2)
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteContactdbListsListIdRecipientsRecipientId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.contactdb.lists>['recipients']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.contactdb.lists>[0],
  params2: Parameters<ReturnType<typeof client.contactdb.lists>['recipients']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<typeof client.contactdb.lists>['recipients']>['delete']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<ReturnType<typeof client.contactdb.lists>['recipients']>['delete']
          >[0]
          options: Parameters<
            ReturnType<ReturnType<typeof client.contactdb.lists>['recipients']>['delete']
          >[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteContactdbListsListIdRecipientsRecipientIdMutationOptions<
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

export function getContactdbRecipientsQueryKey(
  options?: Parameters<typeof client.contactdb.recipients.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['contactdb', '/contactdb/recipients', keyArgs] as const
}

export function getContactdbRecipientsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.contactdb.recipients.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.contactdb.recipients.get>>['error'], null>,
>(options?: Parameters<typeof client.contactdb.recipients.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.contactdb.recipients.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getContactdbRecipientsQueryKey>
  >({
    queryKey: getContactdbRecipientsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.contactdb.recipients.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useContactdbRecipients<
  TData = Extract<
    Awaited<ReturnType<typeof client.contactdb.recipients.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.contactdb.recipients.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.contactdb.recipients.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getContactdbRecipientsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.contactdb.recipients.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getContactdbRecipientsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseContactdbRecipients<
  TData = Extract<
    Awaited<ReturnType<typeof client.contactdb.recipients.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.contactdb.recipients.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.contactdb.recipients.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getContactdbRecipientsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.contactdb.recipients.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getContactdbRecipientsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostContactdbRecipientsMutationKey() {
  return ['contactdb', '/contactdb/recipients', 'POST'] as const
}

export function getPostContactdbRecipientsMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.contactdb.recipients.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.contactdb.recipients.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.contactdb.recipients.post>[0]
      options?: Parameters<typeof client.contactdb.recipients.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostContactdbRecipientsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.contactdb.recipients.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostContactdbRecipients<
  TError = Exclude<Awaited<ReturnType<typeof client.contactdb.recipients.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.contactdb.recipients.post>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<typeof client.contactdb.recipients.post>[0]
          options?: Parameters<typeof client.contactdb.recipients.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostContactdbRecipientsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDeleteContactdbRecipientsMutationKey() {
  return ['contactdb', '/contactdb/recipients', 'DELETE'] as const
}

export function getDeleteContactdbRecipientsMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.contactdb.recipients.delete>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.contactdb.recipients.delete>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.contactdb.recipients.delete>[0]
      options?: Parameters<typeof client.contactdb.recipients.delete>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteContactdbRecipientsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.contactdb.recipients.delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteContactdbRecipients<
  TError = Exclude<Awaited<ReturnType<typeof client.contactdb.recipients.delete>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.contactdb.recipients.delete>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<typeof client.contactdb.recipients.delete>[0]
          options?: Parameters<typeof client.contactdb.recipients.delete>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteContactdbRecipientsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPatchContactdbRecipientsMutationKey() {
  return ['contactdb', '/contactdb/recipients', 'PATCH'] as const
}

export function getPatchContactdbRecipientsMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.contactdb.recipients.patch>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.contactdb.recipients.patch>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.contactdb.recipients.patch>[0]
      options?: Parameters<typeof client.contactdb.recipients.patch>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchContactdbRecipientsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.contactdb.recipients.patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchContactdbRecipients<
  TError = Exclude<Awaited<ReturnType<typeof client.contactdb.recipients.patch>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.contactdb.recipients.patch>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<typeof client.contactdb.recipients.patch>[0]
          options?: Parameters<typeof client.contactdb.recipients.patch>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPatchContactdbRecipientsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getContactdbRecipientsBillableCountQueryKey() {
  return ['contactdb', '/contactdb/recipients/billable_count'] as const
}

export function getContactdbRecipientsBillableCountQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.contactdb.recipients.billable_count.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.contactdb.recipients.billable_count.get>>['error'],
    null
  >,
>(options?: Parameters<typeof client.contactdb.recipients.billable_count.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.contactdb.recipients.billable_count.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getContactdbRecipientsBillableCountQueryKey>
  >({
    queryKey: getContactdbRecipientsBillableCountQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.contactdb.recipients.billable_count.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useContactdbRecipientsBillableCount<
  TData = Extract<
    Awaited<ReturnType<typeof client.contactdb.recipients.billable_count.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.contactdb.recipients.billable_count.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.contactdb.recipients.billable_count.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getContactdbRecipientsBillableCountQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.contactdb.recipients.billable_count.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getContactdbRecipientsBillableCountQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseContactdbRecipientsBillableCount<
  TData = Extract<
    Awaited<ReturnType<typeof client.contactdb.recipients.billable_count.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.contactdb.recipients.billable_count.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.contactdb.recipients.billable_count.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getContactdbRecipientsBillableCountQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.contactdb.recipients.billable_count.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getContactdbRecipientsBillableCountQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getContactdbRecipientsCountQueryKey() {
  return ['contactdb', '/contactdb/recipients/count'] as const
}

export function getContactdbRecipientsCountQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.contactdb.recipients.count.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.contactdb.recipients.count.get>>['error'],
    null
  >,
>(options?: Parameters<typeof client.contactdb.recipients.count.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.contactdb.recipients.count.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getContactdbRecipientsCountQueryKey>
  >({
    queryKey: getContactdbRecipientsCountQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.contactdb.recipients.count.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useContactdbRecipientsCount<
  TData = Extract<
    Awaited<ReturnType<typeof client.contactdb.recipients.count.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.contactdb.recipients.count.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.contactdb.recipients.count.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getContactdbRecipientsCountQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.contactdb.recipients.count.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getContactdbRecipientsCountQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseContactdbRecipientsCount<
  TData = Extract<
    Awaited<ReturnType<typeof client.contactdb.recipients.count.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.contactdb.recipients.count.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.contactdb.recipients.count.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getContactdbRecipientsCountQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.contactdb.recipients.count.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getContactdbRecipientsCountQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getContactdbRecipientsSearchQueryKey(
  options?: Parameters<typeof client.contactdb.recipients.search.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['contactdb', '/contactdb/recipients/search', keyArgs] as const
}

export function getContactdbRecipientsSearchQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.contactdb.recipients.search.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.contactdb.recipients.search.get>>['error'],
    null
  >,
>(options?: Parameters<typeof client.contactdb.recipients.search.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.contactdb.recipients.search.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getContactdbRecipientsSearchQueryKey>
  >({
    queryKey: getContactdbRecipientsSearchQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.contactdb.recipients.search.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useContactdbRecipientsSearch<
  TData = Extract<
    Awaited<ReturnType<typeof client.contactdb.recipients.search.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.contactdb.recipients.search.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.contactdb.recipients.search.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getContactdbRecipientsSearchQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.contactdb.recipients.search.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getContactdbRecipientsSearchQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseContactdbRecipientsSearch<
  TData = Extract<
    Awaited<ReturnType<typeof client.contactdb.recipients.search.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.contactdb.recipients.search.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.contactdb.recipients.search.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getContactdbRecipientsSearchQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.contactdb.recipients.search.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getContactdbRecipientsSearchQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostContactdbRecipientsSearchMutationKey() {
  return ['contactdb', '/contactdb/recipients/search', 'POST'] as const
}

export function getPostContactdbRecipientsSearchMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.contactdb.recipients.search.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.contactdb.recipients.search.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.contactdb.recipients.search.post>[0]
      options?: Parameters<typeof client.contactdb.recipients.search.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostContactdbRecipientsSearchMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.contactdb.recipients.search.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostContactdbRecipientsSearch<
  TError = Exclude<
    Awaited<ReturnType<typeof client.contactdb.recipients.search.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.contactdb.recipients.search.post>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<typeof client.contactdb.recipients.search.post>[0]
          options?: Parameters<typeof client.contactdb.recipients.search.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostContactdbRecipientsSearchMutationOptions<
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

export function getContactdbRecipientsRecipientIdQueryKey(
  params: Parameters<typeof client.contactdb.recipients>[0],
) {
  return ['contactdb', '/contactdb/recipients/{recipient_id}', params] as const
}

export function getContactdbRecipientsRecipientIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.contactdb.recipients>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.contactdb.recipients>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.contactdb.recipients>[0],
  options?: Parameters<ReturnType<typeof client.contactdb.recipients>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.contactdb.recipients>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getContactdbRecipientsRecipientIdQueryKey>
  >({
    queryKey: getContactdbRecipientsRecipientIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.contactdb
        .recipients(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useContactdbRecipientsRecipientId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.contactdb.recipients>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.contactdb.recipients>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.contactdb.recipients>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.contactdb.recipients>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getContactdbRecipientsRecipientIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.contactdb.recipients>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getContactdbRecipientsRecipientIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseContactdbRecipientsRecipientId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.contactdb.recipients>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.contactdb.recipients>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.contactdb.recipients>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.contactdb.recipients>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getContactdbRecipientsRecipientIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.contactdb.recipients>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getContactdbRecipientsRecipientIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getDeleteContactdbRecipientsRecipientIdMutationKey() {
  return ['contactdb', '/contactdb/recipients/{recipient_id}', 'DELETE'] as const
}

export function getDeleteContactdbRecipientsRecipientIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.contactdb.recipients>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.contactdb.recipients>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.contactdb.recipients>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.contactdb.recipients>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.contactdb.recipients>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteContactdbRecipientsRecipientIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.contactdb.recipients(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteContactdbRecipientsRecipientId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.contactdb.recipients>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.contactdb.recipients>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.contactdb.recipients>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.contactdb.recipients>['delete']>[0]
          options?: Parameters<ReturnType<typeof client.contactdb.recipients>['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteContactdbRecipientsRecipientIdMutationOptions<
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

export function getContactdbRecipientsRecipientIdListsQueryKey(
  params: Parameters<typeof client.contactdb.recipients>[0],
) {
  return ['contactdb', '/contactdb/recipients/{recipient_id}/lists', params] as const
}

export function getContactdbRecipientsRecipientIdListsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.contactdb.recipients>['lists']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.contactdb.recipients>['lists']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.contactdb.recipients>[0],
  options?: Parameters<ReturnType<typeof client.contactdb.recipients>['lists']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.contactdb.recipients>['lists']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getContactdbRecipientsRecipientIdListsQueryKey>
  >({
    queryKey: getContactdbRecipientsRecipientIdListsQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.contactdb
        .recipients(params)
        .lists.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useContactdbRecipientsRecipientIdLists<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.contactdb.recipients>['lists']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.contactdb.recipients>['lists']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.contactdb.recipients>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.contactdb.recipients>['lists']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getContactdbRecipientsRecipientIdListsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.contactdb.recipients>['lists']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getContactdbRecipientsRecipientIdListsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseContactdbRecipientsRecipientIdLists<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.contactdb.recipients>['lists']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.contactdb.recipients>['lists']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.contactdb.recipients>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.contactdb.recipients>['lists']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getContactdbRecipientsRecipientIdListsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.contactdb.recipients>['lists']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getContactdbRecipientsRecipientIdListsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getContactdbReservedFieldsQueryKey() {
  return ['contactdb', '/contactdb/reserved_fields'] as const
}

export function getContactdbReservedFieldsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.contactdb.reserved_fields.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.contactdb.reserved_fields.get>>['error'], null>,
>(options?: Parameters<typeof client.contactdb.reserved_fields.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.contactdb.reserved_fields.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getContactdbReservedFieldsQueryKey>
  >({
    queryKey: getContactdbReservedFieldsQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.contactdb.reserved_fields.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useContactdbReservedFields<
  TData = Extract<
    Awaited<ReturnType<typeof client.contactdb.reserved_fields.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.contactdb.reserved_fields.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.contactdb.reserved_fields.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getContactdbReservedFieldsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.contactdb.reserved_fields.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getContactdbReservedFieldsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseContactdbReservedFields<
  TData = Extract<
    Awaited<ReturnType<typeof client.contactdb.reserved_fields.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.contactdb.reserved_fields.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.contactdb.reserved_fields.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getContactdbReservedFieldsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.contactdb.reserved_fields.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getContactdbReservedFieldsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getContactdbSegmentsQueryKey() {
  return ['contactdb', '/contactdb/segments'] as const
}

export function getContactdbSegmentsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.contactdb.segments.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.contactdb.segments.get>>['error'], null>,
>(options?: Parameters<typeof client.contactdb.segments.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.contactdb.segments.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getContactdbSegmentsQueryKey>
  >({
    queryKey: getContactdbSegmentsQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.contactdb.segments.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useContactdbSegments<
  TData = Extract<
    Awaited<ReturnType<typeof client.contactdb.segments.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.contactdb.segments.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.contactdb.segments.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getContactdbSegmentsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.contactdb.segments.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getContactdbSegmentsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseContactdbSegments<
  TData = Extract<
    Awaited<ReturnType<typeof client.contactdb.segments.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.contactdb.segments.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.contactdb.segments.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getContactdbSegmentsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.contactdb.segments.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getContactdbSegmentsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostContactdbSegmentsMutationKey() {
  return ['contactdb', '/contactdb/segments', 'POST'] as const
}

export function getPostContactdbSegmentsMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.contactdb.segments.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.contactdb.segments.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.contactdb.segments.post>[0]
      options?: Parameters<typeof client.contactdb.segments.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostContactdbSegmentsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.contactdb.segments.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostContactdbSegments<
  TError = Exclude<Awaited<ReturnType<typeof client.contactdb.segments.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.contactdb.segments.post>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<typeof client.contactdb.segments.post>[0]
          options?: Parameters<typeof client.contactdb.segments.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostContactdbSegmentsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getContactdbSegmentsSegmentIdQueryKey(
  params: Parameters<typeof client.contactdb.segments>[0],
  options: Parameters<ReturnType<typeof client.contactdb.segments>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['contactdb', '/contactdb/segments/{segment_id}', params, keyArgs] as const
}

export function getContactdbSegmentsSegmentIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.contactdb.segments>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.contactdb.segments>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.contactdb.segments>[0],
  options: Parameters<ReturnType<typeof client.contactdb.segments>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.contactdb.segments>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getContactdbSegmentsSegmentIdQueryKey>
  >({
    queryKey: getContactdbSegmentsSegmentIdQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.contactdb
        .segments(params)
        .get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useContactdbSegmentsSegmentId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.contactdb.segments>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.contactdb.segments>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.contactdb.segments>[0],
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.contactdb.segments>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getContactdbSegmentsSegmentIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.contactdb.segments>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getContactdbSegmentsSegmentIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseContactdbSegmentsSegmentId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.contactdb.segments>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.contactdb.segments>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.contactdb.segments>[0],
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.contactdb.segments>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getContactdbSegmentsSegmentIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.contactdb.segments>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getContactdbSegmentsSegmentIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getDeleteContactdbSegmentsSegmentIdMutationKey() {
  return ['contactdb', '/contactdb/segments/{segment_id}', 'DELETE'] as const
}

export function getDeleteContactdbSegmentsSegmentIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.contactdb.segments>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.contactdb.segments>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.contactdb.segments>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.contactdb.segments>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.contactdb.segments>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteContactdbSegmentsSegmentIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.contactdb.segments(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteContactdbSegmentsSegmentId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.contactdb.segments>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.contactdb.segments>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.contactdb.segments>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.contactdb.segments>['delete']>[0]
          options?: Parameters<ReturnType<typeof client.contactdb.segments>['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteContactdbSegmentsSegmentIdMutationOptions<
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

export function getPatchContactdbSegmentsSegmentIdMutationKey() {
  return ['contactdb', '/contactdb/segments/{segment_id}', 'PATCH'] as const
}

export function getPatchContactdbSegmentsSegmentIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.contactdb.segments>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.contactdb.segments>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.contactdb.segments>['patch']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.contactdb.segments>['patch']>[0]
      options?: Parameters<ReturnType<typeof client.contactdb.segments>['patch']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchContactdbSegmentsSegmentIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.contactdb.segments(params).patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchContactdbSegmentsSegmentId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.contactdb.segments>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.contactdb.segments>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.contactdb.segments>['patch']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.contactdb.segments>['patch']>[0]
          options?: Parameters<ReturnType<typeof client.contactdb.segments>['patch']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPatchContactdbSegmentsSegmentIdMutationOptions<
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

export function getContactdbSegmentsSegmentIdRecipientsQueryKey(
  params: Parameters<typeof client.contactdb.segments>[0],
  options?: Parameters<ReturnType<typeof client.contactdb.segments>['recipients']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['contactdb', '/contactdb/segments/{segment_id}/recipients', params, keyArgs] as const
}

export function getContactdbSegmentsSegmentIdRecipientsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.contactdb.segments>['recipients']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.contactdb.segments>['recipients']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.contactdb.segments>[0],
  options?: Parameters<ReturnType<typeof client.contactdb.segments>['recipients']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.contactdb.segments>['recipients']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getContactdbSegmentsSegmentIdRecipientsQueryKey>
  >({
    queryKey: getContactdbSegmentsSegmentIdRecipientsQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.contactdb
        .segments(params)
        .recipients.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useContactdbSegmentsSegmentIdRecipients<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.contactdb.segments>['recipients']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.contactdb.segments>['recipients']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.contactdb.segments>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.contactdb.segments>['recipients']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getContactdbSegmentsSegmentIdRecipientsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.contactdb.segments>['recipients']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getContactdbSegmentsSegmentIdRecipientsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseContactdbSegmentsSegmentIdRecipients<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.contactdb.segments>['recipients']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.contactdb.segments>['recipients']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.contactdb.segments>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.contactdb.segments>['recipients']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getContactdbSegmentsSegmentIdRecipientsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.contactdb.segments>['recipients']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getContactdbSegmentsSegmentIdRecipientsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getContactdbStatusQueryKey() {
  return ['contactdb', '/contactdb/status'] as const
}

export function getContactdbStatusQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.contactdb.status.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.contactdb.status.get>>['error'], null>,
>(options?: Parameters<typeof client.contactdb.status.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.contactdb.status.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getContactdbStatusQueryKey>
  >({
    queryKey: getContactdbStatusQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.contactdb.status.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useContactdbStatus<
  TData = Extract<Awaited<ReturnType<typeof client.contactdb.status.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.contactdb.status.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.contactdb.status.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getContactdbStatusQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.contactdb.status.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getContactdbStatusQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseContactdbStatus<
  TData = Extract<Awaited<ReturnType<typeof client.contactdb.status.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.contactdb.status.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.contactdb.status.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getContactdbStatusQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.contactdb.status.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getContactdbStatusQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getDesignsQueryKey(options?: Parameters<typeof client.designs.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['designs', '/designs', keyArgs] as const
}

export function getDesignsQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.designs.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.designs.get>>['error'], null>,
>(options?: Parameters<typeof client.designs.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.designs.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getDesignsQueryKey>
  >({
    queryKey: getDesignsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.designs.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useDesigns<
  TData = Extract<Awaited<ReturnType<typeof client.designs.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.designs.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.designs.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getDesignsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.designs.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getDesignsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseDesigns<
  TData = Extract<Awaited<ReturnType<typeof client.designs.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.designs.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.designs.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getDesignsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.designs.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getDesignsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostDesignsMutationKey() {
  return ['designs', '/designs', 'POST'] as const
}

export function getPostDesignsMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.designs.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.designs.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.designs.post>[0]
      options?: Parameters<typeof client.designs.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostDesignsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.designs.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostDesigns<
  TError = Exclude<Awaited<ReturnType<typeof client.designs.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.designs.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.designs.post>[0]
          options?: Parameters<typeof client.designs.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostDesignsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDesignsPreBuiltsQueryKey(
  options?: Parameters<(typeof client.designs)['pre-builts']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['designs', '/designs/pre-builts', keyArgs] as const
}

export function getDesignsPreBuiltsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client.designs)['pre-builts']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.designs)['pre-builts']['get']>>['error'],
    null
  >,
>(options?: Parameters<(typeof client.designs)['pre-builts']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client.designs)['pre-builts']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getDesignsPreBuiltsQueryKey>
  >({
    queryKey: getDesignsPreBuiltsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.designs['pre-builts'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useDesignsPreBuilts<
  TData = Extract<
    Awaited<ReturnType<(typeof client.designs)['pre-builts']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.designs)['pre-builts']['get']>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.designs)['pre-builts']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getDesignsPreBuiltsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.designs)['pre-builts']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getDesignsPreBuiltsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseDesignsPreBuilts<
  TData = Extract<
    Awaited<ReturnType<(typeof client.designs)['pre-builts']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.designs)['pre-builts']['get']>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.designs)['pre-builts']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getDesignsPreBuiltsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.designs)['pre-builts']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getDesignsPreBuiltsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getDesignsPreBuiltsIdQueryKey(
  params: Parameters<(typeof client.designs)['pre-builts']>[0],
) {
  return ['designs', '/designs/pre-builts/{id}', params] as const
}

export function getDesignsPreBuiltsIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.designs)['pre-builts']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.designs)['pre-builts']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.designs)['pre-builts']>[0],
  options?: Parameters<ReturnType<(typeof client.designs)['pre-builts']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client.designs)['pre-builts']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getDesignsPreBuiltsIdQueryKey>
  >({
    queryKey: getDesignsPreBuiltsIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.designs['pre-builts'](params).get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useDesignsPreBuiltsId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.designs)['pre-builts']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.designs)['pre-builts']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.designs)['pre-builts']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client.designs)['pre-builts']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getDesignsPreBuiltsIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client.designs)['pre-builts']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getDesignsPreBuiltsIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseDesignsPreBuiltsId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.designs)['pre-builts']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.designs)['pre-builts']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.designs)['pre-builts']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client.designs)['pre-builts']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getDesignsPreBuiltsIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client.designs)['pre-builts']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getDesignsPreBuiltsIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostDesignsPreBuiltsIdMutationKey() {
  return ['designs', '/designs/pre-builts/{id}', 'POST'] as const
}

export function getPostDesignsPreBuiltsIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.designs)['pre-builts']>['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client.designs)['pre-builts']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client.designs)['pre-builts']>['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<(typeof client.designs)['pre-builts']>['post']>[0]
      options?: Parameters<ReturnType<(typeof client.designs)['pre-builts']>['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostDesignsPreBuiltsIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.designs['pre-builts'](params).post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostDesignsPreBuiltsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.designs)['pre-builts']>['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client.designs)['pre-builts']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client.designs)['pre-builts']>['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<(typeof client.designs)['pre-builts']>['post']>[0]
          options?: Parameters<ReturnType<(typeof client.designs)['pre-builts']>['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostDesignsPreBuiltsIdMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDesignsIdQueryKey(params: Parameters<typeof client.designs>[0]) {
  return ['designs', '/designs/{id}', params] as const
}

export function getDesignsIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.designs>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.designs>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.designs>[0],
  options?: Parameters<ReturnType<typeof client.designs>['get']>[0],
) {
  return queryOptions<
    Extract<Awaited<ReturnType<ReturnType<typeof client.designs>['get']>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getDesignsIdQueryKey>
  >({
    queryKey: getDesignsIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .designs(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useDesignsId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.designs>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.designs>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.designs>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.designs>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getDesignsIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.designs>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getDesignsIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseDesignsId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.designs>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.designs>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.designs>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.designs>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getDesignsIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.designs>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getDesignsIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostDesignsIdMutationKey() {
  return ['designs', '/designs/{id}', 'POST'] as const
}

export function getPostDesignsIdMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.designs>['post']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.designs>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.designs>['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.designs>['post']>[0]
      options?: Parameters<ReturnType<typeof client.designs>['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostDesignsIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.designs(params).post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostDesignsId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.designs>['post']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.designs>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.designs>['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.designs>['post']>[0]
          options?: Parameters<ReturnType<typeof client.designs>['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostDesignsIdMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDeleteDesignsIdMutationKey() {
  return ['designs', '/designs/{id}', 'DELETE'] as const
}

export function getDeleteDesignsIdMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.designs>['delete']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.designs>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.designs>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.designs>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.designs>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteDesignsIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.designs(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteDesignsId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.designs>['delete']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.designs>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.designs>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.designs>['delete']>[0]
          options?: Parameters<ReturnType<typeof client.designs>['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteDesignsIdMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPatchDesignsIdMutationKey() {
  return ['designs', '/designs/{id}', 'PATCH'] as const
}

export function getPatchDesignsIdMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.designs>['patch']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.designs>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.designs>['patch']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.designs>['patch']>[0]
      options?: Parameters<ReturnType<typeof client.designs>['patch']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchDesignsIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.designs(params).patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchDesignsId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.designs>['patch']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.designs>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.designs>['patch']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.designs>['patch']>[0]
          options?: Parameters<ReturnType<typeof client.designs>['patch']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPatchDesignsIdMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDevicesStatsQueryKey(options: Parameters<typeof client.devices.stats.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['devices', '/devices/stats', keyArgs] as const
}

export function getDevicesStatsQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.devices.stats.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.devices.stats.get>>['error'], null>,
>(options: Parameters<typeof client.devices.stats.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.devices.stats.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getDevicesStatsQueryKey>
  >({
    queryKey: getDevicesStatsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.devices.stats.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useDevicesStats<
  TData = Extract<Awaited<ReturnType<typeof client.devices.stats.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.devices.stats.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.devices.stats.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getDevicesStatsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.devices.stats.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getDevicesStatsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseDevicesStats<
  TData = Extract<Awaited<ReturnType<typeof client.devices.stats.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.devices.stats.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.devices.stats.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getDevicesStatsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.devices.stats.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getDevicesStatsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getGeoStatsQueryKey(options: Parameters<typeof client.geo.stats.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['geo', '/geo/stats', keyArgs] as const
}

export function getGeoStatsQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.geo.stats.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.geo.stats.get>>['error'], null>,
>(options: Parameters<typeof client.geo.stats.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.geo.stats.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getGeoStatsQueryKey>
  >({
    queryKey: getGeoStatsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.geo.stats.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useGeoStats<
  TData = Extract<Awaited<ReturnType<typeof client.geo.stats.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.geo.stats.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.geo.stats.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getGeoStatsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.geo.stats.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getGeoStatsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseGeoStats<
  TData = Extract<Awaited<ReturnType<typeof client.geo.stats.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.geo.stats.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.geo.stats.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getGeoStatsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.geo.stats.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getGeoStatsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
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

export function useIps<
  TData = Extract<Awaited<ReturnType<typeof client.ips.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.ips.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.ips.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getIpsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.ips.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getIpsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseIps<
  TData = Extract<Awaited<ReturnType<typeof client.ips.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.ips.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.ips.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getIpsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.ips.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getIpsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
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
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.ips.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.ips.post>[0]
          options?: Parameters<typeof client.ips.post>[1]
        },
        TOnMutateResult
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

export function getIpsAssignedQueryKey() {
  return ['ips', '/ips/assigned'] as const
}

export function getIpsAssignedQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.ips.assigned.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.ips.assigned.get>>['error'], null>,
>(options?: Parameters<typeof client.ips.assigned.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.ips.assigned.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getIpsAssignedQueryKey>
  >({
    queryKey: getIpsAssignedQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.ips.assigned.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useIpsAssigned<
  TData = Extract<Awaited<ReturnType<typeof client.ips.assigned.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.ips.assigned.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.ips.assigned.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getIpsAssignedQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.ips.assigned.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getIpsAssignedQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseIpsAssigned<
  TData = Extract<Awaited<ReturnType<typeof client.ips.assigned.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.ips.assigned.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.ips.assigned.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getIpsAssignedQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.ips.assigned.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getIpsAssignedQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getIpsPoolsQueryKey() {
  return ['ips', '/ips/pools'] as const
}

export function getIpsPoolsQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.ips.pools.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.ips.pools.get>>['error'], null>,
>(options?: Parameters<typeof client.ips.pools.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.ips.pools.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getIpsPoolsQueryKey>
  >({
    queryKey: getIpsPoolsQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.ips.pools.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useIpsPools<
  TData = Extract<Awaited<ReturnType<typeof client.ips.pools.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.ips.pools.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.ips.pools.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getIpsPoolsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.ips.pools.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getIpsPoolsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseIpsPools<
  TData = Extract<Awaited<ReturnType<typeof client.ips.pools.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.ips.pools.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.ips.pools.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getIpsPoolsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.ips.pools.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getIpsPoolsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostIpsPoolsMutationKey() {
  return ['ips', '/ips/pools', 'POST'] as const
}

export function getPostIpsPoolsMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.ips.pools.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.ips.pools.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.ips.pools.post>[0]
      options?: Parameters<typeof client.ips.pools.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostIpsPoolsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.ips.pools.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostIpsPools<
  TError = Exclude<Awaited<ReturnType<typeof client.ips.pools.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.ips.pools.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.ips.pools.post>[0]
          options?: Parameters<typeof client.ips.pools.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostIpsPoolsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getIpsPoolsPoolNameQueryKey(params: Parameters<typeof client.ips.pools>[0]) {
  return ['ips', '/ips/pools/{pool_name}', params] as const
}

export function getIpsPoolsPoolNameQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.ips.pools>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.ips.pools>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.ips.pools>[0],
  options?: Parameters<ReturnType<typeof client.ips.pools>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.ips.pools>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getIpsPoolsPoolNameQueryKey>
  >({
    queryKey: getIpsPoolsPoolNameQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.ips
        .pools(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useIpsPoolsPoolName<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.ips.pools>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.ips.pools>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.ips.pools>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.ips.pools>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getIpsPoolsPoolNameQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.ips.pools>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getIpsPoolsPoolNameQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseIpsPoolsPoolName<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.ips.pools>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.ips.pools>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.ips.pools>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.ips.pools>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getIpsPoolsPoolNameQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.ips.pools>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getIpsPoolsPoolNameQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPutIpsPoolsPoolNameMutationKey() {
  return ['ips', '/ips/pools/{pool_name}', 'PUT'] as const
}

export function getPutIpsPoolsPoolNameMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.ips.pools>['put']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.ips.pools>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.ips.pools>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.ips.pools>['put']>[0]
      options?: Parameters<ReturnType<typeof client.ips.pools>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutIpsPoolsPoolNameMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.ips.pools(params).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutIpsPoolsPoolName<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.ips.pools>['put']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.ips.pools>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.ips.pools>['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.ips.pools>['put']>[0]
          options?: Parameters<ReturnType<typeof client.ips.pools>['put']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutIpsPoolsPoolNameMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDeleteIpsPoolsPoolNameMutationKey() {
  return ['ips', '/ips/pools/{pool_name}', 'DELETE'] as const
}

export function getDeleteIpsPoolsPoolNameMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.ips.pools>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.ips.pools>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.ips.pools>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.ips.pools>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.ips.pools>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteIpsPoolsPoolNameMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.ips.pools(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteIpsPoolsPoolName<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.ips.pools>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.ips.pools>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.ips.pools>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.ips.pools>['delete']>[0]
          options?: Parameters<ReturnType<typeof client.ips.pools>['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteIpsPoolsPoolNameMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostIpsPoolsPoolNameIpsMutationKey() {
  return ['ips', '/ips/pools/{pool_name}/ips', 'POST'] as const
}

export function getPostIpsPoolsPoolNameIpsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.ips.pools>['ips']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.ips.pools>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.ips.pools>['ips']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.ips.pools>['ips']['post']>[0]
      options?: Parameters<ReturnType<typeof client.ips.pools>['ips']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostIpsPoolsPoolNameIpsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.ips.pools(params).ips.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostIpsPoolsPoolNameIps<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.ips.pools>['ips']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.ips.pools>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.ips.pools>['ips']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.ips.pools>['ips']['post']>[0]
          options?: Parameters<ReturnType<typeof client.ips.pools>['ips']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostIpsPoolsPoolNameIpsMutationOptions<TError, TOnMutateResult>(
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

export function getDeleteIpsPoolsPoolNameIpsIpMutationKey() {
  return ['ips', '/ips/pools/{pool_name}/ips/{ip}', 'DELETE'] as const
}

export function getDeleteIpsPoolsPoolNameIpsIpMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.ips.pools>['ips']>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.ips.pools>[0],
  params2: Parameters<ReturnType<typeof client.ips.pools>['ips']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.ips.pools>['ips']>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<ReturnType<typeof client.ips.pools>['ips']>['delete']>[0]
      options?: Parameters<ReturnType<ReturnType<typeof client.ips.pools>['ips']>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteIpsPoolsPoolNameIpsIpMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.ips.pools(params).ips(params2).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteIpsPoolsPoolNameIpsIp<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.ips.pools>['ips']>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.ips.pools>[0],
  params2: Parameters<ReturnType<typeof client.ips.pools>['ips']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client.ips.pools>['ips']>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<ReturnType<typeof client.ips.pools>['ips']>['delete']>[0]
          options?: Parameters<ReturnType<ReturnType<typeof client.ips.pools>['ips']>['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteIpsPoolsPoolNameIpsIpMutationOptions<TError, TOnMutateResult>(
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

export function getIpsRemainingQueryKey() {
  return ['ips', '/ips/remaining'] as const
}

export function getIpsRemainingQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.ips.remaining.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.ips.remaining.get>>['error'], null>,
>(options?: Parameters<typeof client.ips.remaining.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.ips.remaining.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getIpsRemainingQueryKey>
  >({
    queryKey: getIpsRemainingQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.ips.remaining.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useIpsRemaining<
  TData = Extract<Awaited<ReturnType<typeof client.ips.remaining.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.ips.remaining.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.ips.remaining.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getIpsRemainingQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.ips.remaining.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getIpsRemainingQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseIpsRemaining<
  TData = Extract<Awaited<ReturnType<typeof client.ips.remaining.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.ips.remaining.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.ips.remaining.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getIpsRemainingQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.ips.remaining.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getIpsRemainingQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getIpsWarmupQueryKey() {
  return ['ips', '/ips/warmup'] as const
}

export function getIpsWarmupQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.ips.warmup.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.ips.warmup.get>>['error'], null>,
>(options?: Parameters<typeof client.ips.warmup.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.ips.warmup.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getIpsWarmupQueryKey>
  >({
    queryKey: getIpsWarmupQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.ips.warmup.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useIpsWarmup<
  TData = Extract<Awaited<ReturnType<typeof client.ips.warmup.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.ips.warmup.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.ips.warmup.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getIpsWarmupQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.ips.warmup.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getIpsWarmupQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseIpsWarmup<
  TData = Extract<Awaited<ReturnType<typeof client.ips.warmup.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.ips.warmup.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.ips.warmup.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getIpsWarmupQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.ips.warmup.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getIpsWarmupQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostIpsWarmupMutationKey() {
  return ['ips', '/ips/warmup', 'POST'] as const
}

export function getPostIpsWarmupMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.ips.warmup.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.ips.warmup.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.ips.warmup.post>[0]
      options?: Parameters<typeof client.ips.warmup.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostIpsWarmupMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.ips.warmup.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostIpsWarmup<
  TError = Exclude<Awaited<ReturnType<typeof client.ips.warmup.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.ips.warmup.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.ips.warmup.post>[0]
          options?: Parameters<typeof client.ips.warmup.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostIpsWarmupMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getIpsWarmupIpAddressQueryKey(params: Parameters<typeof client.ips.warmup>[0]) {
  return ['ips', '/ips/warmup/{ip_address}', params] as const
}

export function getIpsWarmupIpAddressQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.ips.warmup>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.ips.warmup>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.ips.warmup>[0],
  options?: Parameters<ReturnType<typeof client.ips.warmup>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.ips.warmup>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getIpsWarmupIpAddressQueryKey>
  >({
    queryKey: getIpsWarmupIpAddressQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.ips
        .warmup(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useIpsWarmupIpAddress<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.ips.warmup>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.ips.warmup>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.ips.warmup>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.ips.warmup>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getIpsWarmupIpAddressQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.ips.warmup>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getIpsWarmupIpAddressQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseIpsWarmupIpAddress<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.ips.warmup>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.ips.warmup>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.ips.warmup>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.ips.warmup>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getIpsWarmupIpAddressQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.ips.warmup>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getIpsWarmupIpAddressQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getDeleteIpsWarmupIpAddressMutationKey() {
  return ['ips', '/ips/warmup/{ip_address}', 'DELETE'] as const
}

export function getDeleteIpsWarmupIpAddressMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.ips.warmup>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.ips.warmup>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.ips.warmup>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.ips.warmup>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.ips.warmup>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteIpsWarmupIpAddressMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.ips.warmup(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteIpsWarmupIpAddress<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.ips.warmup>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.ips.warmup>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.ips.warmup>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.ips.warmup>['delete']>[0]
          options?: Parameters<ReturnType<typeof client.ips.warmup>['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteIpsWarmupIpAddressMutationOptions<TError, TOnMutateResult>(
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

export function getIpsIpAddressQueryKey(params: Parameters<typeof client.ips>[0]) {
  return ['ips', '/ips/{ip_address}', params] as const
}

export function getIpsIpAddressQueryOptions<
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
    ReturnType<typeof getIpsIpAddressQueryKey>
  >({
    queryKey: getIpsIpAddressQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .ips(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useIpsIpAddress<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.ips>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.ips>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.ips>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<ReturnType<typeof client.ips>['get']>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getIpsIpAddressQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.ips>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getIpsIpAddressQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseIpsIpAddress<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.ips>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.ips>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.ips>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<ReturnType<typeof client.ips>['get']>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getIpsIpAddressQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.ips>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getIpsIpAddressQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostMailBatchMutationKey() {
  return ['mail', '/mail/batch', 'POST'] as const
}

export function getPostMailBatchMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.mail.batch.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.mail.batch.post>>, { error: null }>['data'],
    TError,
    {
      body?: Parameters<typeof client.mail.batch.post>[0]
      options?: Parameters<typeof client.mail.batch.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostMailBatchMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.mail.batch.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostMailBatch<
  TError = Exclude<Awaited<ReturnType<typeof client.mail.batch.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.mail.batch.post>>, { error: null }>['data'],
        TError,
        {
          body?: Parameters<typeof client.mail.batch.post>[0]
          options?: Parameters<typeof client.mail.batch.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostMailBatchMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getMailBatchBatchIdQueryKey(params: Parameters<typeof client.mail.batch>[0]) {
  return ['mail', '/mail/batch/{batch_id}', params] as const
}

export function getMailBatchBatchIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.mail.batch>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.mail.batch>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.mail.batch>[0],
  options?: Parameters<ReturnType<typeof client.mail.batch>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.mail.batch>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getMailBatchBatchIdQueryKey>
  >({
    queryKey: getMailBatchBatchIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.mail
        .batch(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useMailBatchBatchId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.mail.batch>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.mail.batch>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.mail.batch>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.mail.batch>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getMailBatchBatchIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.mail.batch>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getMailBatchBatchIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseMailBatchBatchId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.mail.batch>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.mail.batch>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.mail.batch>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.mail.batch>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getMailBatchBatchIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.mail.batch>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getMailBatchBatchIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostMailSendMutationKey() {
  return ['mail', '/mail/send', 'POST'] as const
}

export function getPostMailSendMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.mail.send.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.mail.send.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.mail.send.post>[0]
      options?: Parameters<typeof client.mail.send.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostMailSendMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.mail.send.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostMailSend<
  TError = Exclude<Awaited<ReturnType<typeof client.mail.send.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.mail.send.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.mail.send.post>[0]
          options?: Parameters<typeof client.mail.send.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostMailSendMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getMailSettingsQueryKey(options?: Parameters<typeof client.mail_settings.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['mail_settings', '/mail_settings', keyArgs] as const
}

export function getMailSettingsQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.mail_settings.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.mail_settings.get>>['error'], null>,
>(options?: Parameters<typeof client.mail_settings.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.mail_settings.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getMailSettingsQueryKey>
  >({
    queryKey: getMailSettingsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.mail_settings.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useMailSettings<
  TData = Extract<Awaited<ReturnType<typeof client.mail_settings.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.mail_settings.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.mail_settings.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getMailSettingsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.mail_settings.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getMailSettingsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseMailSettings<
  TData = Extract<Awaited<ReturnType<typeof client.mail_settings.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.mail_settings.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.mail_settings.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getMailSettingsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.mail_settings.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getMailSettingsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getMailSettingsAddressWhitelistQueryKey() {
  return ['mail_settings', '/mail_settings/address_whitelist'] as const
}

export function getMailSettingsAddressWhitelistQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.mail_settings.address_whitelist.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.mail_settings.address_whitelist.get>>['error'],
    null
  >,
>(options?: Parameters<typeof client.mail_settings.address_whitelist.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.mail_settings.address_whitelist.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getMailSettingsAddressWhitelistQueryKey>
  >({
    queryKey: getMailSettingsAddressWhitelistQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.mail_settings.address_whitelist.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useMailSettingsAddressWhitelist<
  TData = Extract<
    Awaited<ReturnType<typeof client.mail_settings.address_whitelist.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.mail_settings.address_whitelist.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.mail_settings.address_whitelist.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getMailSettingsAddressWhitelistQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.mail_settings.address_whitelist.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getMailSettingsAddressWhitelistQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseMailSettingsAddressWhitelist<
  TData = Extract<
    Awaited<ReturnType<typeof client.mail_settings.address_whitelist.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.mail_settings.address_whitelist.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.mail_settings.address_whitelist.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getMailSettingsAddressWhitelistQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.mail_settings.address_whitelist.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getMailSettingsAddressWhitelistQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPatchMailSettingsAddressWhitelistMutationKey() {
  return ['mail_settings', '/mail_settings/address_whitelist', 'PATCH'] as const
}

export function getPatchMailSettingsAddressWhitelistMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.mail_settings.address_whitelist.patch>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.mail_settings.address_whitelist.patch>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.mail_settings.address_whitelist.patch>[0]
      options?: Parameters<typeof client.mail_settings.address_whitelist.patch>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchMailSettingsAddressWhitelistMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.mail_settings.address_whitelist.patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchMailSettingsAddressWhitelist<
  TError = Exclude<
    Awaited<ReturnType<typeof client.mail_settings.address_whitelist.patch>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.mail_settings.address_whitelist.patch>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<typeof client.mail_settings.address_whitelist.patch>[0]
          options?: Parameters<typeof client.mail_settings.address_whitelist.patch>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPatchMailSettingsAddressWhitelistMutationOptions<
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

export function getMailSettingsBouncePurgeQueryKey() {
  return ['mail_settings', '/mail_settings/bounce_purge'] as const
}

export function getMailSettingsBouncePurgeQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.mail_settings.bounce_purge.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.mail_settings.bounce_purge.get>>['error'],
    null
  >,
>(options?: Parameters<typeof client.mail_settings.bounce_purge.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.mail_settings.bounce_purge.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getMailSettingsBouncePurgeQueryKey>
  >({
    queryKey: getMailSettingsBouncePurgeQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.mail_settings.bounce_purge.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useMailSettingsBouncePurge<
  TData = Extract<
    Awaited<ReturnType<typeof client.mail_settings.bounce_purge.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.mail_settings.bounce_purge.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.mail_settings.bounce_purge.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getMailSettingsBouncePurgeQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.mail_settings.bounce_purge.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getMailSettingsBouncePurgeQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseMailSettingsBouncePurge<
  TData = Extract<
    Awaited<ReturnType<typeof client.mail_settings.bounce_purge.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.mail_settings.bounce_purge.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.mail_settings.bounce_purge.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getMailSettingsBouncePurgeQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.mail_settings.bounce_purge.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getMailSettingsBouncePurgeQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPatchMailSettingsBouncePurgeMutationKey() {
  return ['mail_settings', '/mail_settings/bounce_purge', 'PATCH'] as const
}

export function getPatchMailSettingsBouncePurgeMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.mail_settings.bounce_purge.patch>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.mail_settings.bounce_purge.patch>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.mail_settings.bounce_purge.patch>[0]
      options?: Parameters<typeof client.mail_settings.bounce_purge.patch>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchMailSettingsBouncePurgeMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.mail_settings.bounce_purge.patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchMailSettingsBouncePurge<
  TError = Exclude<
    Awaited<ReturnType<typeof client.mail_settings.bounce_purge.patch>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.mail_settings.bounce_purge.patch>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<typeof client.mail_settings.bounce_purge.patch>[0]
          options?: Parameters<typeof client.mail_settings.bounce_purge.patch>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPatchMailSettingsBouncePurgeMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getMailSettingsFooterQueryKey() {
  return ['mail_settings', '/mail_settings/footer'] as const
}

export function getMailSettingsFooterQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.mail_settings.footer.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.mail_settings.footer.get>>['error'], null>,
>(options?: Parameters<typeof client.mail_settings.footer.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.mail_settings.footer.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getMailSettingsFooterQueryKey>
  >({
    queryKey: getMailSettingsFooterQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.mail_settings.footer.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useMailSettingsFooter<
  TData = Extract<
    Awaited<ReturnType<typeof client.mail_settings.footer.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.mail_settings.footer.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.mail_settings.footer.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getMailSettingsFooterQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.mail_settings.footer.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getMailSettingsFooterQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseMailSettingsFooter<
  TData = Extract<
    Awaited<ReturnType<typeof client.mail_settings.footer.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.mail_settings.footer.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.mail_settings.footer.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getMailSettingsFooterQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.mail_settings.footer.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getMailSettingsFooterQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPatchMailSettingsFooterMutationKey() {
  return ['mail_settings', '/mail_settings/footer', 'PATCH'] as const
}

export function getPatchMailSettingsFooterMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.mail_settings.footer.patch>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.mail_settings.footer.patch>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.mail_settings.footer.patch>[0]
      options?: Parameters<typeof client.mail_settings.footer.patch>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchMailSettingsFooterMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.mail_settings.footer.patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchMailSettingsFooter<
  TError = Exclude<Awaited<ReturnType<typeof client.mail_settings.footer.patch>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.mail_settings.footer.patch>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<typeof client.mail_settings.footer.patch>[0]
          options?: Parameters<typeof client.mail_settings.footer.patch>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPatchMailSettingsFooterMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getMailSettingsForwardBounceQueryKey() {
  return ['mail_settings', '/mail_settings/forward_bounce'] as const
}

export function getMailSettingsForwardBounceQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.mail_settings.forward_bounce.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.mail_settings.forward_bounce.get>>['error'],
    null
  >,
>(options?: Parameters<typeof client.mail_settings.forward_bounce.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.mail_settings.forward_bounce.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getMailSettingsForwardBounceQueryKey>
  >({
    queryKey: getMailSettingsForwardBounceQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.mail_settings.forward_bounce.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useMailSettingsForwardBounce<
  TData = Extract<
    Awaited<ReturnType<typeof client.mail_settings.forward_bounce.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.mail_settings.forward_bounce.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.mail_settings.forward_bounce.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getMailSettingsForwardBounceQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.mail_settings.forward_bounce.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getMailSettingsForwardBounceQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseMailSettingsForwardBounce<
  TData = Extract<
    Awaited<ReturnType<typeof client.mail_settings.forward_bounce.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.mail_settings.forward_bounce.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.mail_settings.forward_bounce.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getMailSettingsForwardBounceQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.mail_settings.forward_bounce.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getMailSettingsForwardBounceQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPatchMailSettingsForwardBounceMutationKey() {
  return ['mail_settings', '/mail_settings/forward_bounce', 'PATCH'] as const
}

export function getPatchMailSettingsForwardBounceMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.mail_settings.forward_bounce.patch>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.mail_settings.forward_bounce.patch>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.mail_settings.forward_bounce.patch>[0]
      options?: Parameters<typeof client.mail_settings.forward_bounce.patch>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchMailSettingsForwardBounceMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.mail_settings.forward_bounce.patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchMailSettingsForwardBounce<
  TError = Exclude<
    Awaited<ReturnType<typeof client.mail_settings.forward_bounce.patch>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.mail_settings.forward_bounce.patch>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<typeof client.mail_settings.forward_bounce.patch>[0]
          options?: Parameters<typeof client.mail_settings.forward_bounce.patch>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPatchMailSettingsForwardBounceMutationOptions<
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

export function getMailSettingsForwardSpamQueryKey() {
  return ['mail_settings', '/mail_settings/forward_spam'] as const
}

export function getMailSettingsForwardSpamQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.mail_settings.forward_spam.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.mail_settings.forward_spam.get>>['error'],
    null
  >,
>(options?: Parameters<typeof client.mail_settings.forward_spam.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.mail_settings.forward_spam.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getMailSettingsForwardSpamQueryKey>
  >({
    queryKey: getMailSettingsForwardSpamQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.mail_settings.forward_spam.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useMailSettingsForwardSpam<
  TData = Extract<
    Awaited<ReturnType<typeof client.mail_settings.forward_spam.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.mail_settings.forward_spam.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.mail_settings.forward_spam.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getMailSettingsForwardSpamQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.mail_settings.forward_spam.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getMailSettingsForwardSpamQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseMailSettingsForwardSpam<
  TData = Extract<
    Awaited<ReturnType<typeof client.mail_settings.forward_spam.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.mail_settings.forward_spam.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.mail_settings.forward_spam.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getMailSettingsForwardSpamQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.mail_settings.forward_spam.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getMailSettingsForwardSpamQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPatchMailSettingsForwardSpamMutationKey() {
  return ['mail_settings', '/mail_settings/forward_spam', 'PATCH'] as const
}

export function getPatchMailSettingsForwardSpamMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.mail_settings.forward_spam.patch>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.mail_settings.forward_spam.patch>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.mail_settings.forward_spam.patch>[0]
      options?: Parameters<typeof client.mail_settings.forward_spam.patch>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchMailSettingsForwardSpamMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.mail_settings.forward_spam.patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchMailSettingsForwardSpam<
  TError = Exclude<
    Awaited<ReturnType<typeof client.mail_settings.forward_spam.patch>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.mail_settings.forward_spam.patch>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<typeof client.mail_settings.forward_spam.patch>[0]
          options?: Parameters<typeof client.mail_settings.forward_spam.patch>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPatchMailSettingsForwardSpamMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getMailSettingsTemplateQueryKey() {
  return ['mail_settings', '/mail_settings/template'] as const
}

export function getMailSettingsTemplateQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.mail_settings.template.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.mail_settings.template.get>>['error'], null>,
>(options?: Parameters<typeof client.mail_settings.template.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.mail_settings.template.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getMailSettingsTemplateQueryKey>
  >({
    queryKey: getMailSettingsTemplateQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.mail_settings.template.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useMailSettingsTemplate<
  TData = Extract<
    Awaited<ReturnType<typeof client.mail_settings.template.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.mail_settings.template.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.mail_settings.template.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getMailSettingsTemplateQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.mail_settings.template.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getMailSettingsTemplateQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseMailSettingsTemplate<
  TData = Extract<
    Awaited<ReturnType<typeof client.mail_settings.template.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.mail_settings.template.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.mail_settings.template.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getMailSettingsTemplateQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.mail_settings.template.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getMailSettingsTemplateQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPatchMailSettingsTemplateMutationKey() {
  return ['mail_settings', '/mail_settings/template', 'PATCH'] as const
}

export function getPatchMailSettingsTemplateMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.mail_settings.template.patch>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.mail_settings.template.patch>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.mail_settings.template.patch>[0]
      options?: Parameters<typeof client.mail_settings.template.patch>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchMailSettingsTemplateMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.mail_settings.template.patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchMailSettingsTemplate<
  TError = Exclude<Awaited<ReturnType<typeof client.mail_settings.template.patch>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.mail_settings.template.patch>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<typeof client.mail_settings.template.patch>[0]
          options?: Parameters<typeof client.mail_settings.template.patch>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPatchMailSettingsTemplateMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getMailboxProvidersStatsQueryKey(
  options: Parameters<typeof client.mailbox_providers.stats.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['mailbox_providers', '/mailbox_providers/stats', keyArgs] as const
}

export function getMailboxProvidersStatsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.mailbox_providers.stats.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.mailbox_providers.stats.get>>['error'], null>,
>(options: Parameters<typeof client.mailbox_providers.stats.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.mailbox_providers.stats.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getMailboxProvidersStatsQueryKey>
  >({
    queryKey: getMailboxProvidersStatsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.mailbox_providers.stats.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useMailboxProvidersStats<
  TData = Extract<
    Awaited<ReturnType<typeof client.mailbox_providers.stats.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.mailbox_providers.stats.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.mailbox_providers.stats.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getMailboxProvidersStatsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.mailbox_providers.stats.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getMailboxProvidersStatsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseMailboxProvidersStats<
  TData = Extract<
    Awaited<ReturnType<typeof client.mailbox_providers.stats.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.mailbox_providers.stats.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.mailbox_providers.stats.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getMailboxProvidersStatsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.mailbox_providers.stats.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getMailboxProvidersStatsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getMarketingContactsQueryKey() {
  return ['marketing', '/marketing/contacts'] as const
}

export function getMarketingContactsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.marketing.contacts.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.marketing.contacts.get>>['error'], null>,
>(options?: Parameters<typeof client.marketing.contacts.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.marketing.contacts.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getMarketingContactsQueryKey>
  >({
    queryKey: getMarketingContactsQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.marketing.contacts.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useMarketingContacts<
  TData = Extract<
    Awaited<ReturnType<typeof client.marketing.contacts.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.marketing.contacts.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.marketing.contacts.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getMarketingContactsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.marketing.contacts.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getMarketingContactsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseMarketingContacts<
  TData = Extract<
    Awaited<ReturnType<typeof client.marketing.contacts.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.marketing.contacts.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.marketing.contacts.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getMarketingContactsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.marketing.contacts.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getMarketingContactsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPutMarketingContactsMutationKey() {
  return ['marketing', '/marketing/contacts', 'PUT'] as const
}

export function getPutMarketingContactsMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.marketing.contacts.put>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.marketing.contacts.put>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.marketing.contacts.put>[0]
      options?: Parameters<typeof client.marketing.contacts.put>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutMarketingContactsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.marketing.contacts.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutMarketingContacts<
  TError = Exclude<Awaited<ReturnType<typeof client.marketing.contacts.put>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.marketing.contacts.put>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.marketing.contacts.put>[0]
          options?: Parameters<typeof client.marketing.contacts.put>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutMarketingContactsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDeleteMarketingContactsMutationKey() {
  return ['marketing', '/marketing/contacts', 'DELETE'] as const
}

export function getDeleteMarketingContactsMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.marketing.contacts.delete>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.marketing.contacts.delete>>, { error: null }>['data'],
    TError,
    {
      body?: Parameters<typeof client.marketing.contacts.delete>[0]
      options?: Parameters<typeof client.marketing.contacts.delete>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteMarketingContactsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.marketing.contacts.delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteMarketingContacts<
  TError = Exclude<Awaited<ReturnType<typeof client.marketing.contacts.delete>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.marketing.contacts.delete>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<typeof client.marketing.contacts.delete>[0]
          options?: Parameters<typeof client.marketing.contacts.delete>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteMarketingContactsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostMarketingContactsBatchMutationKey() {
  return ['marketing', '/marketing/contacts/batch', 'POST'] as const
}

export function getPostMarketingContactsBatchMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.marketing.contacts.batch.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.marketing.contacts.batch.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.marketing.contacts.batch.post>[0]
      options?: Parameters<typeof client.marketing.contacts.batch.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostMarketingContactsBatchMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.marketing.contacts.batch.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostMarketingContactsBatch<
  TError = Exclude<Awaited<ReturnType<typeof client.marketing.contacts.batch.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.marketing.contacts.batch.post>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<typeof client.marketing.contacts.batch.post>[0]
          options?: Parameters<typeof client.marketing.contacts.batch.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostMarketingContactsBatchMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getMarketingContactsCountQueryKey() {
  return ['marketing', '/marketing/contacts/count'] as const
}

export function getMarketingContactsCountQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.marketing.contacts.count.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.marketing.contacts.count.get>>['error'], null>,
>(options?: Parameters<typeof client.marketing.contacts.count.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.marketing.contacts.count.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getMarketingContactsCountQueryKey>
  >({
    queryKey: getMarketingContactsCountQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.marketing.contacts.count.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useMarketingContactsCount<
  TData = Extract<
    Awaited<ReturnType<typeof client.marketing.contacts.count.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.marketing.contacts.count.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.marketing.contacts.count.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getMarketingContactsCountQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.marketing.contacts.count.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getMarketingContactsCountQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseMarketingContactsCount<
  TData = Extract<
    Awaited<ReturnType<typeof client.marketing.contacts.count.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.marketing.contacts.count.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.marketing.contacts.count.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getMarketingContactsCountQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.marketing.contacts.count.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getMarketingContactsCountQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getMarketingContactsExportsQueryKey() {
  return ['marketing', '/marketing/contacts/exports'] as const
}

export function getMarketingContactsExportsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.marketing.contacts.exports.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.marketing.contacts.exports.get>>['error'],
    null
  >,
>(options?: Parameters<typeof client.marketing.contacts.exports.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.marketing.contacts.exports.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getMarketingContactsExportsQueryKey>
  >({
    queryKey: getMarketingContactsExportsQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.marketing.contacts.exports.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useMarketingContactsExports<
  TData = Extract<
    Awaited<ReturnType<typeof client.marketing.contacts.exports.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.marketing.contacts.exports.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.marketing.contacts.exports.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getMarketingContactsExportsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.marketing.contacts.exports.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getMarketingContactsExportsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseMarketingContactsExports<
  TData = Extract<
    Awaited<ReturnType<typeof client.marketing.contacts.exports.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.marketing.contacts.exports.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.marketing.contacts.exports.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getMarketingContactsExportsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.marketing.contacts.exports.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getMarketingContactsExportsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostMarketingContactsExportsMutationKey() {
  return ['marketing', '/marketing/contacts/exports', 'POST'] as const
}

export function getPostMarketingContactsExportsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.marketing.contacts.exports.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.marketing.contacts.exports.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.marketing.contacts.exports.post>[0]
      options?: Parameters<typeof client.marketing.contacts.exports.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostMarketingContactsExportsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.marketing.contacts.exports.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostMarketingContactsExports<
  TError = Exclude<
    Awaited<ReturnType<typeof client.marketing.contacts.exports.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.marketing.contacts.exports.post>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<typeof client.marketing.contacts.exports.post>[0]
          options?: Parameters<typeof client.marketing.contacts.exports.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostMarketingContactsExportsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getMarketingContactsExportsIdQueryKey(
  params: Parameters<typeof client.marketing.contacts.exports>[0],
) {
  return ['marketing', '/marketing/contacts/exports/{id}', params] as const
}

export function getMarketingContactsExportsIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.marketing.contacts.exports>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.marketing.contacts.exports>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.marketing.contacts.exports>[0],
  options?: Parameters<ReturnType<typeof client.marketing.contacts.exports>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.marketing.contacts.exports>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getMarketingContactsExportsIdQueryKey>
  >({
    queryKey: getMarketingContactsExportsIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.marketing.contacts
        .exports(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useMarketingContactsExportsId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.marketing.contacts.exports>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.marketing.contacts.exports>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.marketing.contacts.exports>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.marketing.contacts.exports>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getMarketingContactsExportsIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.marketing.contacts.exports>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getMarketingContactsExportsIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseMarketingContactsExportsId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.marketing.contacts.exports>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.marketing.contacts.exports>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.marketing.contacts.exports>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.marketing.contacts.exports>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getMarketingContactsExportsIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.marketing.contacts.exports>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getMarketingContactsExportsIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPutMarketingContactsImportsMutationKey() {
  return ['marketing', '/marketing/contacts/imports', 'PUT'] as const
}

export function getPutMarketingContactsImportsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.marketing.contacts.imports.put>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.marketing.contacts.imports.put>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.marketing.contacts.imports.put>[0]
      options?: Parameters<typeof client.marketing.contacts.imports.put>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutMarketingContactsImportsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.marketing.contacts.imports.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutMarketingContactsImports<
  TError = Exclude<
    Awaited<ReturnType<typeof client.marketing.contacts.imports.put>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.marketing.contacts.imports.put>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<typeof client.marketing.contacts.imports.put>[0]
          options?: Parameters<typeof client.marketing.contacts.imports.put>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutMarketingContactsImportsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getMarketingContactsImportsIdQueryKey(
  params: Parameters<typeof client.marketing.contacts.imports>[0],
) {
  return ['marketing', '/marketing/contacts/imports/{id}', params] as const
}

export function getMarketingContactsImportsIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.marketing.contacts.imports>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.marketing.contacts.imports>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.marketing.contacts.imports>[0],
  options?: Parameters<ReturnType<typeof client.marketing.contacts.imports>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.marketing.contacts.imports>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getMarketingContactsImportsIdQueryKey>
  >({
    queryKey: getMarketingContactsImportsIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.marketing.contacts
        .imports(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useMarketingContactsImportsId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.marketing.contacts.imports>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.marketing.contacts.imports>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.marketing.contacts.imports>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.marketing.contacts.imports>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getMarketingContactsImportsIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.marketing.contacts.imports>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getMarketingContactsImportsIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseMarketingContactsImportsId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.marketing.contacts.imports>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.marketing.contacts.imports>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.marketing.contacts.imports>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.marketing.contacts.imports>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getMarketingContactsImportsIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.marketing.contacts.imports>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getMarketingContactsImportsIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostMarketingContactsSearchMutationKey() {
  return ['marketing', '/marketing/contacts/search', 'POST'] as const
}

export function getPostMarketingContactsSearchMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.marketing.contacts.search.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.marketing.contacts.search.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.marketing.contacts.search.post>[0]
      options?: Parameters<typeof client.marketing.contacts.search.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostMarketingContactsSearchMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.marketing.contacts.search.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostMarketingContactsSearch<
  TError = Exclude<
    Awaited<ReturnType<typeof client.marketing.contacts.search.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.marketing.contacts.search.post>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<typeof client.marketing.contacts.search.post>[0]
          options?: Parameters<typeof client.marketing.contacts.search.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostMarketingContactsSearchMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostMarketingContactsSearchEmailsMutationKey() {
  return ['marketing', '/marketing/contacts/search/emails', 'POST'] as const
}

export function getPostMarketingContactsSearchEmailsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.marketing.contacts.search.emails.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.marketing.contacts.search.emails.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.marketing.contacts.search.emails.post>[0]
      options?: Parameters<typeof client.marketing.contacts.search.emails.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostMarketingContactsSearchEmailsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.marketing.contacts.search.emails.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostMarketingContactsSearchEmails<
  TError = Exclude<
    Awaited<ReturnType<typeof client.marketing.contacts.search.emails.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.marketing.contacts.search.emails.post>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<typeof client.marketing.contacts.search.emails.post>[0]
          options?: Parameters<typeof client.marketing.contacts.search.emails.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostMarketingContactsSearchEmailsMutationOptions<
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

export function getMarketingContactsIdQueryKey(
  params: Parameters<typeof client.marketing.contacts>[0],
) {
  return ['marketing', '/marketing/contacts/{id}', params] as const
}

export function getMarketingContactsIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.marketing.contacts>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.marketing.contacts>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.marketing.contacts>[0],
  options?: Parameters<ReturnType<typeof client.marketing.contacts>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.marketing.contacts>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getMarketingContactsIdQueryKey>
  >({
    queryKey: getMarketingContactsIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.marketing
        .contacts(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useMarketingContactsId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.marketing.contacts>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.marketing.contacts>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.marketing.contacts>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.marketing.contacts>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getMarketingContactsIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.marketing.contacts>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getMarketingContactsIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseMarketingContactsId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.marketing.contacts>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.marketing.contacts>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.marketing.contacts>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.marketing.contacts>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getMarketingContactsIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.marketing.contacts>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getMarketingContactsIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getMarketingFieldDefinitionsQueryKey() {
  return ['marketing', '/marketing/field_definitions'] as const
}

export function getMarketingFieldDefinitionsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.marketing.field_definitions.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.marketing.field_definitions.get>>['error'],
    null
  >,
>(options?: Parameters<typeof client.marketing.field_definitions.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.marketing.field_definitions.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getMarketingFieldDefinitionsQueryKey>
  >({
    queryKey: getMarketingFieldDefinitionsQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.marketing.field_definitions.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useMarketingFieldDefinitions<
  TData = Extract<
    Awaited<ReturnType<typeof client.marketing.field_definitions.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.marketing.field_definitions.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.marketing.field_definitions.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getMarketingFieldDefinitionsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.marketing.field_definitions.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getMarketingFieldDefinitionsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseMarketingFieldDefinitions<
  TData = Extract<
    Awaited<ReturnType<typeof client.marketing.field_definitions.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.marketing.field_definitions.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.marketing.field_definitions.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getMarketingFieldDefinitionsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.marketing.field_definitions.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getMarketingFieldDefinitionsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostMarketingFieldDefinitionsMutationKey() {
  return ['marketing', '/marketing/field_definitions', 'POST'] as const
}

export function getPostMarketingFieldDefinitionsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.marketing.field_definitions.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.marketing.field_definitions.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.marketing.field_definitions.post>[0]
      options?: Parameters<typeof client.marketing.field_definitions.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostMarketingFieldDefinitionsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.marketing.field_definitions.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostMarketingFieldDefinitions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.marketing.field_definitions.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.marketing.field_definitions.post>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<typeof client.marketing.field_definitions.post>[0]
          options?: Parameters<typeof client.marketing.field_definitions.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostMarketingFieldDefinitionsMutationOptions<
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

export function getDeleteMarketingFieldDefinitionsCustomFieldIdMutationKey() {
  return ['marketing', '/marketing/field_definitions/{custom_field_id}', 'DELETE'] as const
}

export function getDeleteMarketingFieldDefinitionsCustomFieldIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.marketing.field_definitions>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.marketing.field_definitions>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.marketing.field_definitions>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.marketing.field_definitions>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.marketing.field_definitions>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteMarketingFieldDefinitionsCustomFieldIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.marketing.field_definitions(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteMarketingFieldDefinitionsCustomFieldId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.marketing.field_definitions>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.marketing.field_definitions>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.marketing.field_definitions>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.marketing.field_definitions>['delete']>[0]
          options?: Parameters<ReturnType<typeof client.marketing.field_definitions>['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteMarketingFieldDefinitionsCustomFieldIdMutationOptions<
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

export function getPatchMarketingFieldDefinitionsCustomFieldIdMutationKey() {
  return ['marketing', '/marketing/field_definitions/{custom_field_id}', 'PATCH'] as const
}

export function getPatchMarketingFieldDefinitionsCustomFieldIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.marketing.field_definitions>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.marketing.field_definitions>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.marketing.field_definitions>['patch']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.marketing.field_definitions>['patch']>[0]
      options?: Parameters<ReturnType<typeof client.marketing.field_definitions>['patch']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchMarketingFieldDefinitionsCustomFieldIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.marketing.field_definitions(params).patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchMarketingFieldDefinitionsCustomFieldId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.marketing.field_definitions>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.marketing.field_definitions>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.marketing.field_definitions>['patch']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.marketing.field_definitions>['patch']>[0]
          options?: Parameters<ReturnType<typeof client.marketing.field_definitions>['patch']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPatchMarketingFieldDefinitionsCustomFieldIdMutationOptions<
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

export function getMarketingListsQueryKey(
  options?: Parameters<typeof client.marketing.lists.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['marketing', '/marketing/lists', keyArgs] as const
}

export function getMarketingListsQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.marketing.lists.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.marketing.lists.get>>['error'], null>,
>(options?: Parameters<typeof client.marketing.lists.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.marketing.lists.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getMarketingListsQueryKey>
  >({
    queryKey: getMarketingListsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.marketing.lists.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useMarketingLists<
  TData = Extract<Awaited<ReturnType<typeof client.marketing.lists.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.marketing.lists.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.marketing.lists.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getMarketingListsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.marketing.lists.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getMarketingListsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseMarketingLists<
  TData = Extract<Awaited<ReturnType<typeof client.marketing.lists.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.marketing.lists.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.marketing.lists.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getMarketingListsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.marketing.lists.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getMarketingListsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostMarketingListsMutationKey() {
  return ['marketing', '/marketing/lists', 'POST'] as const
}

export function getPostMarketingListsMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.marketing.lists.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.marketing.lists.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.marketing.lists.post>[0]
      options?: Parameters<typeof client.marketing.lists.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostMarketingListsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.marketing.lists.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostMarketingLists<
  TError = Exclude<Awaited<ReturnType<typeof client.marketing.lists.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.marketing.lists.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.marketing.lists.post>[0]
          options?: Parameters<typeof client.marketing.lists.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostMarketingListsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getMarketingListsIdQueryKey(
  params: Parameters<typeof client.marketing.lists>[0],
  options?: Parameters<ReturnType<typeof client.marketing.lists>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['marketing', '/marketing/lists/{id}', params, keyArgs] as const
}

export function getMarketingListsIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.marketing.lists>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.marketing.lists>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.marketing.lists>[0],
  options?: Parameters<ReturnType<typeof client.marketing.lists>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.marketing.lists>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getMarketingListsIdQueryKey>
  >({
    queryKey: getMarketingListsIdQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.marketing
        .lists(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useMarketingListsId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.marketing.lists>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.marketing.lists>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.marketing.lists>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.marketing.lists>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getMarketingListsIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.marketing.lists>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getMarketingListsIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseMarketingListsId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.marketing.lists>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.marketing.lists>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.marketing.lists>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.marketing.lists>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getMarketingListsIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.marketing.lists>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getMarketingListsIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getDeleteMarketingListsIdMutationKey() {
  return ['marketing', '/marketing/lists/{id}', 'DELETE'] as const
}

export function getDeleteMarketingListsIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.marketing.lists>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.marketing.lists>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.marketing.lists>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.marketing.lists>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.marketing.lists>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteMarketingListsIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.marketing.lists(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteMarketingListsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.marketing.lists>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.marketing.lists>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.marketing.lists>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.marketing.lists>['delete']>[0]
          options?: Parameters<ReturnType<typeof client.marketing.lists>['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteMarketingListsIdMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPatchMarketingListsIdMutationKey() {
  return ['marketing', '/marketing/lists/{id}', 'PATCH'] as const
}

export function getPatchMarketingListsIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.marketing.lists>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.marketing.lists>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.marketing.lists>['patch']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.marketing.lists>['patch']>[0]
      options?: Parameters<ReturnType<typeof client.marketing.lists>['patch']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchMarketingListsIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.marketing.lists(params).patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchMarketingListsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.marketing.lists>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.marketing.lists>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.marketing.lists>['patch']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.marketing.lists>['patch']>[0]
          options?: Parameters<ReturnType<typeof client.marketing.lists>['patch']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPatchMarketingListsIdMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDeleteMarketingListsIdContactsMutationKey() {
  return ['marketing', '/marketing/lists/{id}/contacts', 'DELETE'] as const
}

export function getDeleteMarketingListsIdContactsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.marketing.lists>['contacts']['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.marketing.lists>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.marketing.lists>['contacts']['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.marketing.lists>['contacts']['delete']>[0]
      options: Parameters<ReturnType<typeof client.marketing.lists>['contacts']['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteMarketingListsIdContactsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.marketing.lists(params).contacts.delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteMarketingListsIdContacts<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.marketing.lists>['contacts']['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.marketing.lists>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.marketing.lists>['contacts']['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.marketing.lists>['contacts']['delete']>[0]
          options: Parameters<ReturnType<typeof client.marketing.lists>['contacts']['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteMarketingListsIdContactsMutationOptions<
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

export function getMarketingListsIdContactsCountQueryKey(
  params: Parameters<typeof client.marketing.lists>[0],
) {
  return ['marketing', '/marketing/lists/{id}/contacts/count', params] as const
}

export function getMarketingListsIdContactsCountQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.marketing.lists>['contacts']['count']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.marketing.lists>['contacts']['count']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.marketing.lists>[0],
  options?: Parameters<ReturnType<typeof client.marketing.lists>['contacts']['count']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.marketing.lists>['contacts']['count']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getMarketingListsIdContactsCountQueryKey>
  >({
    queryKey: getMarketingListsIdContactsCountQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.marketing
        .lists(params)
        .contacts.count.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useMarketingListsIdContactsCount<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.marketing.lists>['contacts']['count']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.marketing.lists>['contacts']['count']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.marketing.lists>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<typeof client.marketing.lists>['contacts']['count']['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getMarketingListsIdContactsCountQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.marketing.lists>['contacts']['count']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getMarketingListsIdContactsCountQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseMarketingListsIdContactsCount<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.marketing.lists>['contacts']['count']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.marketing.lists>['contacts']['count']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.marketing.lists>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<typeof client.marketing.lists>['contacts']['count']['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getMarketingListsIdContactsCountQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.marketing.lists>['contacts']['count']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getMarketingListsIdContactsCountQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getMarketingSegmentsQueryKey(
  options?: Parameters<typeof client.marketing.segments.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['marketing', '/marketing/segments', keyArgs] as const
}

export function getMarketingSegmentsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.marketing.segments.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.marketing.segments.get>>['error'], null>,
>(options?: Parameters<typeof client.marketing.segments.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.marketing.segments.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getMarketingSegmentsQueryKey>
  >({
    queryKey: getMarketingSegmentsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.marketing.segments.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useMarketingSegments<
  TData = Extract<
    Awaited<ReturnType<typeof client.marketing.segments.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.marketing.segments.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.marketing.segments.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getMarketingSegmentsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.marketing.segments.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getMarketingSegmentsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseMarketingSegments<
  TData = Extract<
    Awaited<ReturnType<typeof client.marketing.segments.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.marketing.segments.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.marketing.segments.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getMarketingSegmentsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.marketing.segments.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getMarketingSegmentsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostMarketingSegmentsMutationKey() {
  return ['marketing', '/marketing/segments', 'POST'] as const
}

export function getPostMarketingSegmentsMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.marketing.segments.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.marketing.segments.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.marketing.segments.post>[0]
      options?: Parameters<typeof client.marketing.segments.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostMarketingSegmentsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.marketing.segments.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostMarketingSegments<
  TError = Exclude<Awaited<ReturnType<typeof client.marketing.segments.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.marketing.segments.post>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<typeof client.marketing.segments.post>[0]
          options?: Parameters<typeof client.marketing.segments.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostMarketingSegmentsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getMarketingSegments20QueryKey(
  options?: Parameters<(typeof client.marketing.segments)['2.0']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['marketing', '/marketing/segments/2.0', keyArgs] as const
}

export function getMarketingSegments20QueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client.marketing.segments)['2.0']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.marketing.segments)['2.0']['get']>>['error'],
    null
  >,
>(options?: Parameters<(typeof client.marketing.segments)['2.0']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client.marketing.segments)['2.0']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getMarketingSegments20QueryKey>
  >({
    queryKey: getMarketingSegments20QueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.marketing.segments['2.0'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useMarketingSegments20<
  TData = Extract<
    Awaited<ReturnType<(typeof client.marketing.segments)['2.0']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.marketing.segments)['2.0']['get']>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.marketing.segments)['2.0']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getMarketingSegments20QueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.marketing.segments)['2.0']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getMarketingSegments20QueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseMarketingSegments20<
  TData = Extract<
    Awaited<ReturnType<(typeof client.marketing.segments)['2.0']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.marketing.segments)['2.0']['get']>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.marketing.segments)['2.0']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getMarketingSegments20QueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.marketing.segments)['2.0']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getMarketingSegments20QueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostMarketingSegments20MutationKey() {
  return ['marketing', '/marketing/segments/2.0', 'POST'] as const
}

export function getPostMarketingSegments20MutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.marketing.segments)['2.0']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.marketing.segments)['2.0']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client.marketing.segments)['2.0']['post']>[0]
      options?: Parameters<(typeof client.marketing.segments)['2.0']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostMarketingSegments20MutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.marketing.segments['2.0'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostMarketingSegments20<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.marketing.segments)['2.0']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client.marketing.segments)['2.0']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<(typeof client.marketing.segments)['2.0']['post']>[0]
          options?: Parameters<(typeof client.marketing.segments)['2.0']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostMarketingSegments20MutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getMarketingSegments20SegmentIdQueryKey(
  params: Parameters<(typeof client.marketing.segments)['2.0']>[0],
  options?: Parameters<ReturnType<(typeof client.marketing.segments)['2.0']>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['marketing', '/marketing/segments/2.0/{segment_id}', params, keyArgs] as const
}

export function getMarketingSegments20SegmentIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.marketing.segments)['2.0']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.marketing.segments)['2.0']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.marketing.segments)['2.0']>[0],
  options?: Parameters<ReturnType<(typeof client.marketing.segments)['2.0']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client.marketing.segments)['2.0']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getMarketingSegments20SegmentIdQueryKey>
  >({
    queryKey: getMarketingSegments20SegmentIdQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.marketing.segments['2.0'](params).get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useMarketingSegments20SegmentId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.marketing.segments)['2.0']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.marketing.segments)['2.0']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.marketing.segments)['2.0']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client.marketing.segments)['2.0']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getMarketingSegments20SegmentIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client.marketing.segments)['2.0']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getMarketingSegments20SegmentIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseMarketingSegments20SegmentId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.marketing.segments)['2.0']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.marketing.segments)['2.0']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.marketing.segments)['2.0']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client.marketing.segments)['2.0']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getMarketingSegments20SegmentIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client.marketing.segments)['2.0']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getMarketingSegments20SegmentIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getDeleteMarketingSegments20SegmentIdMutationKey() {
  return ['marketing', '/marketing/segments/2.0/{segment_id}', 'DELETE'] as const
}

export function getDeleteMarketingSegments20SegmentIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.marketing.segments)['2.0']>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client.marketing.segments)['2.0']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client.marketing.segments)['2.0']>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<(typeof client.marketing.segments)['2.0']>['delete']>[0]
      options?: Parameters<ReturnType<(typeof client.marketing.segments)['2.0']>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteMarketingSegments20SegmentIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.marketing.segments['2.0'](params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteMarketingSegments20SegmentId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.marketing.segments)['2.0']>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client.marketing.segments)['2.0']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client.marketing.segments)['2.0']>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<(typeof client.marketing.segments)['2.0']>['delete']>[0]
          options?: Parameters<ReturnType<(typeof client.marketing.segments)['2.0']>['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteMarketingSegments20SegmentIdMutationOptions<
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

export function getPatchMarketingSegments20SegmentIdMutationKey() {
  return ['marketing', '/marketing/segments/2.0/{segment_id}', 'PATCH'] as const
}

export function getPatchMarketingSegments20SegmentIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.marketing.segments)['2.0']>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client.marketing.segments)['2.0']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client.marketing.segments)['2.0']>['patch']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<(typeof client.marketing.segments)['2.0']>['patch']>[0]
      options?: Parameters<ReturnType<(typeof client.marketing.segments)['2.0']>['patch']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchMarketingSegments20SegmentIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.marketing.segments['2.0'](params).patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchMarketingSegments20SegmentId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.marketing.segments)['2.0']>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client.marketing.segments)['2.0']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client.marketing.segments)['2.0']>['patch']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<(typeof client.marketing.segments)['2.0']>['patch']>[0]
          options?: Parameters<ReturnType<(typeof client.marketing.segments)['2.0']>['patch']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPatchMarketingSegments20SegmentIdMutationOptions<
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

export function getPostMarketingSegmentsDeleteMutationKey() {
  return ['marketing', '/marketing/segments/delete', 'POST'] as const
}

export function getPostMarketingSegmentsDeleteMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.marketing.segments.delete.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.marketing.segments.delete.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.marketing.segments.delete.post>[0]
      options?: Parameters<typeof client.marketing.segments.delete.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostMarketingSegmentsDeleteMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.marketing.segments.delete.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostMarketingSegmentsDelete<
  TError = Exclude<
    Awaited<ReturnType<typeof client.marketing.segments.delete.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.marketing.segments.delete.post>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<typeof client.marketing.segments.delete.post>[0]
          options?: Parameters<typeof client.marketing.segments.delete.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostMarketingSegmentsDeleteMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getMarketingSegmentsSegmentIdQueryKey(
  params: Parameters<typeof client.marketing.segments>[0],
  options?: Parameters<ReturnType<typeof client.marketing.segments>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['marketing', '/marketing/segments/{segment_id}', params, keyArgs] as const
}

export function getMarketingSegmentsSegmentIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.marketing.segments>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.marketing.segments>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.marketing.segments>[0],
  options?: Parameters<ReturnType<typeof client.marketing.segments>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.marketing.segments>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getMarketingSegmentsSegmentIdQueryKey>
  >({
    queryKey: getMarketingSegmentsSegmentIdQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.marketing
        .segments(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useMarketingSegmentsSegmentId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.marketing.segments>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.marketing.segments>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.marketing.segments>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.marketing.segments>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getMarketingSegmentsSegmentIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.marketing.segments>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getMarketingSegmentsSegmentIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseMarketingSegmentsSegmentId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.marketing.segments>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.marketing.segments>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.marketing.segments>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.marketing.segments>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getMarketingSegmentsSegmentIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.marketing.segments>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getMarketingSegmentsSegmentIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getDeleteMarketingSegmentsSegmentIdMutationKey() {
  return ['marketing', '/marketing/segments/{segment_id}', 'DELETE'] as const
}

export function getDeleteMarketingSegmentsSegmentIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.marketing.segments>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.marketing.segments>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.marketing.segments>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.marketing.segments>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.marketing.segments>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteMarketingSegmentsSegmentIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.marketing.segments(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteMarketingSegmentsSegmentId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.marketing.segments>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.marketing.segments>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.marketing.segments>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.marketing.segments>['delete']>[0]
          options?: Parameters<ReturnType<typeof client.marketing.segments>['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteMarketingSegmentsSegmentIdMutationOptions<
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

export function getPatchMarketingSegmentsSegmentIdMutationKey() {
  return ['marketing', '/marketing/segments/{segment_id}', 'PATCH'] as const
}

export function getPatchMarketingSegmentsSegmentIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.marketing.segments>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.marketing.segments>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.marketing.segments>['patch']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.marketing.segments>['patch']>[0]
      options?: Parameters<ReturnType<typeof client.marketing.segments>['patch']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchMarketingSegmentsSegmentIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.marketing.segments(params).patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchMarketingSegmentsSegmentId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.marketing.segments>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.marketing.segments>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.marketing.segments>['patch']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.marketing.segments>['patch']>[0]
          options?: Parameters<ReturnType<typeof client.marketing.segments>['patch']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPatchMarketingSegmentsSegmentIdMutationOptions<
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

export function getPostMarketingSendersMutationKey() {
  return ['marketing', '/marketing/senders', 'POST'] as const
}

export function getPostMarketingSendersMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.marketing.senders.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.marketing.senders.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.marketing.senders.post>[0]
      options?: Parameters<typeof client.marketing.senders.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostMarketingSendersMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.marketing.senders.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostMarketingSenders<
  TError = Exclude<Awaited<ReturnType<typeof client.marketing.senders.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.marketing.senders.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.marketing.senders.post>[0]
          options?: Parameters<typeof client.marketing.senders.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostMarketingSendersMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getMarketingSinglesendsQueryKey(
  options?: Parameters<typeof client.marketing.singlesends.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['marketing', '/marketing/singlesends', keyArgs] as const
}

export function getMarketingSinglesendsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.marketing.singlesends.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.marketing.singlesends.get>>['error'], null>,
>(options?: Parameters<typeof client.marketing.singlesends.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.marketing.singlesends.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getMarketingSinglesendsQueryKey>
  >({
    queryKey: getMarketingSinglesendsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.marketing.singlesends.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useMarketingSinglesends<
  TData = Extract<
    Awaited<ReturnType<typeof client.marketing.singlesends.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.marketing.singlesends.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.marketing.singlesends.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getMarketingSinglesendsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.marketing.singlesends.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getMarketingSinglesendsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseMarketingSinglesends<
  TData = Extract<
    Awaited<ReturnType<typeof client.marketing.singlesends.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.marketing.singlesends.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.marketing.singlesends.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getMarketingSinglesendsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.marketing.singlesends.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getMarketingSinglesendsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostMarketingSinglesendsMutationKey() {
  return ['marketing', '/marketing/singlesends', 'POST'] as const
}

export function getPostMarketingSinglesendsMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.marketing.singlesends.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.marketing.singlesends.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.marketing.singlesends.post>[0]
      options?: Parameters<typeof client.marketing.singlesends.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostMarketingSinglesendsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.marketing.singlesends.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostMarketingSinglesends<
  TError = Exclude<Awaited<ReturnType<typeof client.marketing.singlesends.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.marketing.singlesends.post>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<typeof client.marketing.singlesends.post>[0]
          options?: Parameters<typeof client.marketing.singlesends.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostMarketingSinglesendsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDeleteMarketingSinglesendsMutationKey() {
  return ['marketing', '/marketing/singlesends', 'DELETE'] as const
}

export function getDeleteMarketingSinglesendsMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.marketing.singlesends.delete>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.marketing.singlesends.delete>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<typeof client.marketing.singlesends.delete>[0]
      options?: Parameters<typeof client.marketing.singlesends.delete>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteMarketingSinglesendsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.marketing.singlesends.delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteMarketingSinglesends<
  TError = Exclude<Awaited<ReturnType<typeof client.marketing.singlesends.delete>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.marketing.singlesends.delete>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<typeof client.marketing.singlesends.delete>[0]
          options?: Parameters<typeof client.marketing.singlesends.delete>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteMarketingSinglesendsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getMarketingSinglesendsCategoriesQueryKey() {
  return ['marketing', '/marketing/singlesends/categories'] as const
}

export function getMarketingSinglesendsCategoriesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.marketing.singlesends.categories.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.marketing.singlesends.categories.get>>['error'],
    null
  >,
>(options?: Parameters<typeof client.marketing.singlesends.categories.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.marketing.singlesends.categories.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getMarketingSinglesendsCategoriesQueryKey>
  >({
    queryKey: getMarketingSinglesendsCategoriesQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.marketing.singlesends.categories.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useMarketingSinglesendsCategories<
  TData = Extract<
    Awaited<ReturnType<typeof client.marketing.singlesends.categories.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.marketing.singlesends.categories.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.marketing.singlesends.categories.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getMarketingSinglesendsCategoriesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.marketing.singlesends.categories.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getMarketingSinglesendsCategoriesQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseMarketingSinglesendsCategories<
  TData = Extract<
    Awaited<ReturnType<typeof client.marketing.singlesends.categories.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.marketing.singlesends.categories.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.marketing.singlesends.categories.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getMarketingSinglesendsCategoriesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.marketing.singlesends.categories.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getMarketingSinglesendsCategoriesQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostMarketingSinglesendsSearchMutationKey() {
  return ['marketing', '/marketing/singlesends/search', 'POST'] as const
}

export function getPostMarketingSinglesendsSearchMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.marketing.singlesends.search.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.marketing.singlesends.search.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.marketing.singlesends.search.post>[0]
      options?: Parameters<typeof client.marketing.singlesends.search.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostMarketingSinglesendsSearchMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.marketing.singlesends.search.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostMarketingSinglesendsSearch<
  TError = Exclude<
    Awaited<ReturnType<typeof client.marketing.singlesends.search.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.marketing.singlesends.search.post>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<typeof client.marketing.singlesends.search.post>[0]
          options?: Parameters<typeof client.marketing.singlesends.search.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostMarketingSinglesendsSearchMutationOptions<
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

export function getMarketingSinglesendsIdQueryKey(
  params: Parameters<typeof client.marketing.singlesends>[0],
) {
  return ['marketing', '/marketing/singlesends/{id}', params] as const
}

export function getMarketingSinglesendsIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.marketing.singlesends>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.marketing.singlesends>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.marketing.singlesends>[0],
  options?: Parameters<ReturnType<typeof client.marketing.singlesends>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.marketing.singlesends>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getMarketingSinglesendsIdQueryKey>
  >({
    queryKey: getMarketingSinglesendsIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.marketing
        .singlesends(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useMarketingSinglesendsId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.marketing.singlesends>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.marketing.singlesends>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.marketing.singlesends>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.marketing.singlesends>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getMarketingSinglesendsIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.marketing.singlesends>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getMarketingSinglesendsIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseMarketingSinglesendsId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.marketing.singlesends>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.marketing.singlesends>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.marketing.singlesends>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.marketing.singlesends>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getMarketingSinglesendsIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.marketing.singlesends>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getMarketingSinglesendsIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostMarketingSinglesendsIdMutationKey() {
  return ['marketing', '/marketing/singlesends/{id}', 'POST'] as const
}

export function getPostMarketingSinglesendsIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.marketing.singlesends>['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.marketing.singlesends>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.marketing.singlesends>['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.marketing.singlesends>['post']>[0]
      options?: Parameters<ReturnType<typeof client.marketing.singlesends>['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostMarketingSinglesendsIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.marketing.singlesends(params).post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostMarketingSinglesendsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.marketing.singlesends>['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.marketing.singlesends>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.marketing.singlesends>['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.marketing.singlesends>['post']>[0]
          options?: Parameters<ReturnType<typeof client.marketing.singlesends>['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostMarketingSinglesendsIdMutationOptions<TError, TOnMutateResult>(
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

export function getDeleteMarketingSinglesendsIdMutationKey() {
  return ['marketing', '/marketing/singlesends/{id}', 'DELETE'] as const
}

export function getDeleteMarketingSinglesendsIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.marketing.singlesends>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.marketing.singlesends>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.marketing.singlesends>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.marketing.singlesends>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.marketing.singlesends>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteMarketingSinglesendsIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.marketing.singlesends(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteMarketingSinglesendsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.marketing.singlesends>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.marketing.singlesends>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.marketing.singlesends>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.marketing.singlesends>['delete']>[0]
          options?: Parameters<ReturnType<typeof client.marketing.singlesends>['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteMarketingSinglesendsIdMutationOptions<TError, TOnMutateResult>(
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

export function getPatchMarketingSinglesendsIdMutationKey() {
  return ['marketing', '/marketing/singlesends/{id}', 'PATCH'] as const
}

export function getPatchMarketingSinglesendsIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.marketing.singlesends>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.marketing.singlesends>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.marketing.singlesends>['patch']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.marketing.singlesends>['patch']>[0]
      options?: Parameters<ReturnType<typeof client.marketing.singlesends>['patch']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchMarketingSinglesendsIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.marketing.singlesends(params).patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchMarketingSinglesendsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.marketing.singlesends>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.marketing.singlesends>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.marketing.singlesends>['patch']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.marketing.singlesends>['patch']>[0]
          options?: Parameters<ReturnType<typeof client.marketing.singlesends>['patch']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPatchMarketingSinglesendsIdMutationOptions<TError, TOnMutateResult>(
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

export function getPutMarketingSinglesendsIdScheduleMutationKey() {
  return ['marketing', '/marketing/singlesends/{id}/schedule', 'PUT'] as const
}

export function getPutMarketingSinglesendsIdScheduleMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.marketing.singlesends>['schedule']['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.marketing.singlesends>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.marketing.singlesends>['schedule']['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.marketing.singlesends>['schedule']['put']>[0]
      options?: Parameters<ReturnType<typeof client.marketing.singlesends>['schedule']['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutMarketingSinglesendsIdScheduleMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.marketing.singlesends(params).schedule.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutMarketingSinglesendsIdSchedule<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.marketing.singlesends>['schedule']['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.marketing.singlesends>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.marketing.singlesends>['schedule']['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.marketing.singlesends>['schedule']['put']>[0]
          options?: Parameters<
            ReturnType<typeof client.marketing.singlesends>['schedule']['put']
          >[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutMarketingSinglesendsIdScheduleMutationOptions<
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

export function getDeleteMarketingSinglesendsIdScheduleMutationKey() {
  return ['marketing', '/marketing/singlesends/{id}/schedule', 'DELETE'] as const
}

export function getDeleteMarketingSinglesendsIdScheduleMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.marketing.singlesends>['schedule']['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.marketing.singlesends>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.marketing.singlesends>['schedule']['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.marketing.singlesends>['schedule']['delete']>[0]
      options?: Parameters<ReturnType<typeof client.marketing.singlesends>['schedule']['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteMarketingSinglesendsIdScheduleMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.marketing
        .singlesends(params)
        .schedule.delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteMarketingSinglesendsIdSchedule<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.marketing.singlesends>['schedule']['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.marketing.singlesends>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<typeof client.marketing.singlesends>['schedule']['delete']>
          >,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<
            ReturnType<typeof client.marketing.singlesends>['schedule']['delete']
          >[0]
          options?: Parameters<
            ReturnType<typeof client.marketing.singlesends>['schedule']['delete']
          >[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteMarketingSinglesendsIdScheduleMutationOptions<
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

export function getMarketingStatsAutomationsQueryKey(
  options?: Parameters<typeof client.marketing.stats.automations.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['marketing', '/marketing/stats/automations', keyArgs] as const
}

export function getMarketingStatsAutomationsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.marketing.stats.automations.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.marketing.stats.automations.get>>['error'],
    null
  >,
>(options?: Parameters<typeof client.marketing.stats.automations.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.marketing.stats.automations.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getMarketingStatsAutomationsQueryKey>
  >({
    queryKey: getMarketingStatsAutomationsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.marketing.stats.automations.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useMarketingStatsAutomations<
  TData = Extract<
    Awaited<ReturnType<typeof client.marketing.stats.automations.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.marketing.stats.automations.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.marketing.stats.automations.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getMarketingStatsAutomationsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.marketing.stats.automations.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getMarketingStatsAutomationsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseMarketingStatsAutomations<
  TData = Extract<
    Awaited<ReturnType<typeof client.marketing.stats.automations.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.marketing.stats.automations.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.marketing.stats.automations.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getMarketingStatsAutomationsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.marketing.stats.automations.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getMarketingStatsAutomationsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getMarketingStatsAutomationsExportQueryKey(
  options?: Parameters<typeof client.marketing.stats.automations.export.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['marketing', '/marketing/stats/automations/export', keyArgs] as const
}

export function getMarketingStatsAutomationsExportQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.marketing.stats.automations.export.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.marketing.stats.automations.export.get>>['error'],
    null
  >,
>(options?: Parameters<typeof client.marketing.stats.automations.export.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.marketing.stats.automations.export.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getMarketingStatsAutomationsExportQueryKey>
  >({
    queryKey: getMarketingStatsAutomationsExportQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.marketing.stats.automations.export.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useMarketingStatsAutomationsExport<
  TData = Extract<
    Awaited<ReturnType<typeof client.marketing.stats.automations.export.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.marketing.stats.automations.export.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.marketing.stats.automations.export.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getMarketingStatsAutomationsExportQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.marketing.stats.automations.export.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getMarketingStatsAutomationsExportQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseMarketingStatsAutomationsExport<
  TData = Extract<
    Awaited<ReturnType<typeof client.marketing.stats.automations.export.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.marketing.stats.automations.export.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.marketing.stats.automations.export.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getMarketingStatsAutomationsExportQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.marketing.stats.automations.export.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getMarketingStatsAutomationsExportQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getMarketingStatsAutomationsIdQueryKey(
  params: Parameters<typeof client.marketing.stats.automations>[0],
  options?: Parameters<ReturnType<typeof client.marketing.stats.automations>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['marketing', '/marketing/stats/automations/{id}', params, keyArgs] as const
}

export function getMarketingStatsAutomationsIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.marketing.stats.automations>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.marketing.stats.automations>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.marketing.stats.automations>[0],
  options?: Parameters<ReturnType<typeof client.marketing.stats.automations>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.marketing.stats.automations>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getMarketingStatsAutomationsIdQueryKey>
  >({
    queryKey: getMarketingStatsAutomationsIdQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.marketing.stats
        .automations(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useMarketingStatsAutomationsId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.marketing.stats.automations>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.marketing.stats.automations>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.marketing.stats.automations>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.marketing.stats.automations>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getMarketingStatsAutomationsIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.marketing.stats.automations>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getMarketingStatsAutomationsIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseMarketingStatsAutomationsId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.marketing.stats.automations>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.marketing.stats.automations>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.marketing.stats.automations>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.marketing.stats.automations>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getMarketingStatsAutomationsIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.marketing.stats.automations>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getMarketingStatsAutomationsIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getMarketingStatsAutomationsIdLinksQueryKey(
  params: Parameters<typeof client.marketing.stats.automations>[0],
  options?: Parameters<ReturnType<typeof client.marketing.stats.automations>['links']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['marketing', '/marketing/stats/automations/{id}/links', params, keyArgs] as const
}

export function getMarketingStatsAutomationsIdLinksQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.marketing.stats.automations>['links']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.marketing.stats.automations>['links']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.marketing.stats.automations>[0],
  options?: Parameters<ReturnType<typeof client.marketing.stats.automations>['links']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.marketing.stats.automations>['links']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getMarketingStatsAutomationsIdLinksQueryKey>
  >({
    queryKey: getMarketingStatsAutomationsIdLinksQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.marketing.stats
        .automations(params)
        .links.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useMarketingStatsAutomationsIdLinks<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.marketing.stats.automations>['links']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.marketing.stats.automations>['links']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.marketing.stats.automations>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<typeof client.marketing.stats.automations>['links']['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getMarketingStatsAutomationsIdLinksQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.marketing.stats.automations>['links']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getMarketingStatsAutomationsIdLinksQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseMarketingStatsAutomationsIdLinks<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.marketing.stats.automations>['links']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.marketing.stats.automations>['links']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.marketing.stats.automations>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<typeof client.marketing.stats.automations>['links']['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getMarketingStatsAutomationsIdLinksQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.marketing.stats.automations>['links']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getMarketingStatsAutomationsIdLinksQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getMarketingStatsSinglesendsQueryKey(
  options?: Parameters<typeof client.marketing.stats.singlesends.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['marketing', '/marketing/stats/singlesends', keyArgs] as const
}

export function getMarketingStatsSinglesendsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.marketing.stats.singlesends.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.marketing.stats.singlesends.get>>['error'],
    null
  >,
>(options?: Parameters<typeof client.marketing.stats.singlesends.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.marketing.stats.singlesends.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getMarketingStatsSinglesendsQueryKey>
  >({
    queryKey: getMarketingStatsSinglesendsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.marketing.stats.singlesends.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useMarketingStatsSinglesends<
  TData = Extract<
    Awaited<ReturnType<typeof client.marketing.stats.singlesends.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.marketing.stats.singlesends.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.marketing.stats.singlesends.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getMarketingStatsSinglesendsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.marketing.stats.singlesends.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getMarketingStatsSinglesendsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseMarketingStatsSinglesends<
  TData = Extract<
    Awaited<ReturnType<typeof client.marketing.stats.singlesends.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.marketing.stats.singlesends.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.marketing.stats.singlesends.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getMarketingStatsSinglesendsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.marketing.stats.singlesends.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getMarketingStatsSinglesendsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getMarketingStatsSinglesendsExportQueryKey(
  options?: Parameters<typeof client.marketing.stats.singlesends.export.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['marketing', '/marketing/stats/singlesends/export', keyArgs] as const
}

export function getMarketingStatsSinglesendsExportQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.marketing.stats.singlesends.export.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.marketing.stats.singlesends.export.get>>['error'],
    null
  >,
>(options?: Parameters<typeof client.marketing.stats.singlesends.export.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.marketing.stats.singlesends.export.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getMarketingStatsSinglesendsExportQueryKey>
  >({
    queryKey: getMarketingStatsSinglesendsExportQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.marketing.stats.singlesends.export.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useMarketingStatsSinglesendsExport<
  TData = Extract<
    Awaited<ReturnType<typeof client.marketing.stats.singlesends.export.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.marketing.stats.singlesends.export.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.marketing.stats.singlesends.export.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getMarketingStatsSinglesendsExportQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.marketing.stats.singlesends.export.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getMarketingStatsSinglesendsExportQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseMarketingStatsSinglesendsExport<
  TData = Extract<
    Awaited<ReturnType<typeof client.marketing.stats.singlesends.export.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.marketing.stats.singlesends.export.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.marketing.stats.singlesends.export.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getMarketingStatsSinglesendsExportQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.marketing.stats.singlesends.export.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getMarketingStatsSinglesendsExportQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getMarketingStatsSinglesendsIdQueryKey(
  params: Parameters<typeof client.marketing.stats.singlesends>[0],
  options?: Parameters<ReturnType<typeof client.marketing.stats.singlesends>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['marketing', '/marketing/stats/singlesends/{id}', params, keyArgs] as const
}

export function getMarketingStatsSinglesendsIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.marketing.stats.singlesends>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.marketing.stats.singlesends>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.marketing.stats.singlesends>[0],
  options?: Parameters<ReturnType<typeof client.marketing.stats.singlesends>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.marketing.stats.singlesends>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getMarketingStatsSinglesendsIdQueryKey>
  >({
    queryKey: getMarketingStatsSinglesendsIdQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.marketing.stats
        .singlesends(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useMarketingStatsSinglesendsId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.marketing.stats.singlesends>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.marketing.stats.singlesends>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.marketing.stats.singlesends>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.marketing.stats.singlesends>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getMarketingStatsSinglesendsIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.marketing.stats.singlesends>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getMarketingStatsSinglesendsIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseMarketingStatsSinglesendsId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.marketing.stats.singlesends>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.marketing.stats.singlesends>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.marketing.stats.singlesends>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.marketing.stats.singlesends>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getMarketingStatsSinglesendsIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.marketing.stats.singlesends>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getMarketingStatsSinglesendsIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getMarketingStatsSinglesendsIdLinksQueryKey(
  params: Parameters<typeof client.marketing.stats.singlesends>[0],
  options?: Parameters<ReturnType<typeof client.marketing.stats.singlesends>['links']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['marketing', '/marketing/stats/singlesends/{id}/links', params, keyArgs] as const
}

export function getMarketingStatsSinglesendsIdLinksQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.marketing.stats.singlesends>['links']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.marketing.stats.singlesends>['links']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.marketing.stats.singlesends>[0],
  options?: Parameters<ReturnType<typeof client.marketing.stats.singlesends>['links']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.marketing.stats.singlesends>['links']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getMarketingStatsSinglesendsIdLinksQueryKey>
  >({
    queryKey: getMarketingStatsSinglesendsIdLinksQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.marketing.stats
        .singlesends(params)
        .links.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useMarketingStatsSinglesendsIdLinks<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.marketing.stats.singlesends>['links']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.marketing.stats.singlesends>['links']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.marketing.stats.singlesends>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<typeof client.marketing.stats.singlesends>['links']['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getMarketingStatsSinglesendsIdLinksQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.marketing.stats.singlesends>['links']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getMarketingStatsSinglesendsIdLinksQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseMarketingStatsSinglesendsIdLinks<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.marketing.stats.singlesends>['links']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.marketing.stats.singlesends>['links']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.marketing.stats.singlesends>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<typeof client.marketing.stats.singlesends>['links']['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getMarketingStatsSinglesendsIdLinksQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.marketing.stats.singlesends>['links']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getMarketingStatsSinglesendsIdLinksQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostMarketingTestSendEmailMutationKey() {
  return ['marketing', '/marketing/test/send_email', 'POST'] as const
}

export function getPostMarketingTestSendEmailMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.marketing.test.send_email.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.marketing.test.send_email.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.marketing.test.send_email.post>[0]
      options?: Parameters<typeof client.marketing.test.send_email.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostMarketingTestSendEmailMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.marketing.test.send_email.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostMarketingTestSendEmail<
  TError = Exclude<
    Awaited<ReturnType<typeof client.marketing.test.send_email.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.marketing.test.send_email.post>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<typeof client.marketing.test.send_email.post>[0]
          options?: Parameters<typeof client.marketing.test.send_email.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostMarketingTestSendEmailMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getMessagesQueryKey(options: Parameters<typeof client.messages.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['messages', '/messages', keyArgs] as const
}

export function getMessagesQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.messages.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.messages.get>>['error'], null>,
>(options: Parameters<typeof client.messages.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.messages.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getMessagesQueryKey>
  >({
    queryKey: getMessagesQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.messages.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useMessages<
  TData = Extract<Awaited<ReturnType<typeof client.messages.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.messages.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.messages.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getMessagesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.messages.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getMessagesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseMessages<
  TData = Extract<Awaited<ReturnType<typeof client.messages.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.messages.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.messages.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getMessagesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.messages.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getMessagesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostMessagesDownloadMutationKey() {
  return ['messages', '/messages/download', 'POST'] as const
}

export function getPostMessagesDownloadMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.messages.download.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.messages.download.post>>, { error: null }>['data'],
    TError,
    {
      body?: Parameters<typeof client.messages.download.post>[0]
      options: Parameters<typeof client.messages.download.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostMessagesDownloadMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.messages.download.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostMessagesDownload<
  TError = Exclude<Awaited<ReturnType<typeof client.messages.download.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.messages.download.post>>, { error: null }>['data'],
        TError,
        {
          body?: Parameters<typeof client.messages.download.post>[0]
          options: Parameters<typeof client.messages.download.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostMessagesDownloadMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getMessagesDownloadDownloadUuidQueryKey(
  params: Parameters<typeof client.messages.download>[0],
) {
  return ['messages', '/messages/download/{download_uuid}', params] as const
}

export function getMessagesDownloadDownloadUuidQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.messages.download>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.messages.download>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.messages.download>[0],
  options: Parameters<ReturnType<typeof client.messages.download>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.messages.download>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getMessagesDownloadDownloadUuidQueryKey>
  >({
    queryKey: getMessagesDownloadDownloadUuidQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.messages
        .download(params)
        .get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useMessagesDownloadDownloadUuid<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.messages.download>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.messages.download>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.messages.download>[0],
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.messages.download>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getMessagesDownloadDownloadUuidQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.messages.download>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getMessagesDownloadDownloadUuidQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseMessagesDownloadDownloadUuid<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.messages.download>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.messages.download>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.messages.download>[0],
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.messages.download>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getMessagesDownloadDownloadUuidQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.messages.download>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getMessagesDownloadDownloadUuidQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getMessagesMsgIdQueryKey(params: Parameters<typeof client.messages>[0]) {
  return ['messages', '/messages/{msg_id}', params] as const
}

export function getMessagesMsgIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.messages>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.messages>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.messages>[0],
  options: Parameters<ReturnType<typeof client.messages>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.messages>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getMessagesMsgIdQueryKey>
  >({
    queryKey: getMessagesMsgIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .messages(params)
        .get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useMessagesMsgId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.messages>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.messages>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.messages>[0],
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.messages>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getMessagesMsgIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.messages>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getMessagesMsgIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseMessagesMsgId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.messages>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.messages>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.messages>[0],
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.messages>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getMessagesMsgIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.messages>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getMessagesMsgIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPartnerSettingsQueryKey(
  options?: Parameters<typeof client.partner_settings.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['partner_settings', '/partner_settings', keyArgs] as const
}

export function getPartnerSettingsQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.partner_settings.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.partner_settings.get>>['error'], null>,
>(options?: Parameters<typeof client.partner_settings.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.partner_settings.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getPartnerSettingsQueryKey>
  >({
    queryKey: getPartnerSettingsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.partner_settings.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function usePartnerSettings<
  TData = Extract<Awaited<ReturnType<typeof client.partner_settings.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.partner_settings.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.partner_settings.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getPartnerSettingsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.partner_settings.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getPartnerSettingsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspensePartnerSettings<
  TData = Extract<Awaited<ReturnType<typeof client.partner_settings.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.partner_settings.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.partner_settings.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getPartnerSettingsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.partner_settings.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getPartnerSettingsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPartnerSettingsNewRelicQueryKey() {
  return ['partner_settings', '/partner_settings/new_relic'] as const
}

export function getPartnerSettingsNewRelicQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.partner_settings.new_relic.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.partner_settings.new_relic.get>>['error'],
    null
  >,
>(options?: Parameters<typeof client.partner_settings.new_relic.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.partner_settings.new_relic.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getPartnerSettingsNewRelicQueryKey>
  >({
    queryKey: getPartnerSettingsNewRelicQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.partner_settings.new_relic.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function usePartnerSettingsNewRelic<
  TData = Extract<
    Awaited<ReturnType<typeof client.partner_settings.new_relic.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.partner_settings.new_relic.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.partner_settings.new_relic.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getPartnerSettingsNewRelicQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.partner_settings.new_relic.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getPartnerSettingsNewRelicQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspensePartnerSettingsNewRelic<
  TData = Extract<
    Awaited<ReturnType<typeof client.partner_settings.new_relic.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.partner_settings.new_relic.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.partner_settings.new_relic.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getPartnerSettingsNewRelicQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.partner_settings.new_relic.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getPartnerSettingsNewRelicQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPatchPartnerSettingsNewRelicMutationKey() {
  return ['partner_settings', '/partner_settings/new_relic', 'PATCH'] as const
}

export function getPatchPartnerSettingsNewRelicMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.partner_settings.new_relic.patch>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.partner_settings.new_relic.patch>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.partner_settings.new_relic.patch>[0]
      options?: Parameters<typeof client.partner_settings.new_relic.patch>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchPartnerSettingsNewRelicMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.partner_settings.new_relic.patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchPartnerSettingsNewRelic<
  TError = Exclude<
    Awaited<ReturnType<typeof client.partner_settings.new_relic.patch>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.partner_settings.new_relic.patch>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<typeof client.partner_settings.new_relic.patch>[0]
          options?: Parameters<typeof client.partner_settings.new_relic.patch>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPatchPartnerSettingsNewRelicMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getScopesQueryKey() {
  return ['scopes', '/scopes'] as const
}

export function getScopesQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.scopes.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.scopes.get>>['error'], null>,
>(options?: Parameters<typeof client.scopes.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.scopes.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getScopesQueryKey>
  >({
    queryKey: getScopesQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.scopes.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useScopes<
  TData = Extract<Awaited<ReturnType<typeof client.scopes.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.scopes.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.scopes.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getScopesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.scopes.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getScopesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseScopes<
  TData = Extract<Awaited<ReturnType<typeof client.scopes.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.scopes.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.scopes.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getScopesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.scopes.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getScopesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getScopesRequestsQueryKey(
  options?: Parameters<typeof client.scopes.requests.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['scopes', '/scopes/requests', keyArgs] as const
}

export function getScopesRequestsQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.scopes.requests.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.scopes.requests.get>>['error'], null>,
>(options?: Parameters<typeof client.scopes.requests.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.scopes.requests.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getScopesRequestsQueryKey>
  >({
    queryKey: getScopesRequestsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.scopes.requests.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useScopesRequests<
  TData = Extract<Awaited<ReturnType<typeof client.scopes.requests.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.scopes.requests.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.scopes.requests.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getScopesRequestsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.scopes.requests.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getScopesRequestsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseScopesRequests<
  TData = Extract<Awaited<ReturnType<typeof client.scopes.requests.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.scopes.requests.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.scopes.requests.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getScopesRequestsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.scopes.requests.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getScopesRequestsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getDeleteScopesRequestsRequestIdMutationKey() {
  return ['scopes', '/scopes/requests/{request_id}', 'DELETE'] as const
}

export function getDeleteScopesRequestsRequestIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.scopes.requests>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.scopes.requests>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.scopes.requests>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.scopes.requests>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.scopes.requests>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteScopesRequestsRequestIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.scopes.requests(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteScopesRequestsRequestId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.scopes.requests>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.scopes.requests>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.scopes.requests>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.scopes.requests>['delete']>[0]
          options?: Parameters<ReturnType<typeof client.scopes.requests>['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteScopesRequestsRequestIdMutationOptions<TError, TOnMutateResult>(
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

export function getPatchScopesRequestsRequestIdApproveMutationKey() {
  return ['scopes', '/scopes/requests/{request_id}/approve', 'PATCH'] as const
}

export function getPatchScopesRequestsRequestIdApproveMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.scopes.requests>['approve']['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.scopes.requests>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.scopes.requests>['approve']['patch']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.scopes.requests>['approve']['patch']>[0]
      options?: Parameters<ReturnType<typeof client.scopes.requests>['approve']['patch']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchScopesRequestsRequestIdApproveMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.scopes.requests(params).approve.patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchScopesRequestsRequestIdApprove<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.scopes.requests>['approve']['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.scopes.requests>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.scopes.requests>['approve']['patch']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.scopes.requests>['approve']['patch']>[0]
          options?: Parameters<ReturnType<typeof client.scopes.requests>['approve']['patch']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPatchScopesRequestsRequestIdApproveMutationOptions<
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

export function getSendersQueryKey() {
  return ['senders', '/senders'] as const
}

export function getSendersQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.senders.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.senders.get>>['error'], null>,
>(options?: Parameters<typeof client.senders.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.senders.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getSendersQueryKey>
  >({
    queryKey: getSendersQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.senders.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useSenders<
  TData = Extract<Awaited<ReturnType<typeof client.senders.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.senders.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.senders.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getSendersQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.senders.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getSendersQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseSenders<
  TData = Extract<Awaited<ReturnType<typeof client.senders.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.senders.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.senders.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getSendersQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.senders.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getSendersQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostSendersMutationKey() {
  return ['senders', '/senders', 'POST'] as const
}

export function getPostSendersMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.senders.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.senders.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.senders.post>[0]
      options?: Parameters<typeof client.senders.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostSendersMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.senders.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostSenders<
  TError = Exclude<Awaited<ReturnType<typeof client.senders.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.senders.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.senders.post>[0]
          options?: Parameters<typeof client.senders.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostSendersMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getSendersSenderIdQueryKey(params: Parameters<typeof client.senders>[0]) {
  return ['senders', '/senders/{sender_id}', params] as const
}

export function getSendersSenderIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.senders>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.senders>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.senders>[0],
  options?: Parameters<ReturnType<typeof client.senders>['get']>[0],
) {
  return queryOptions<
    Extract<Awaited<ReturnType<ReturnType<typeof client.senders>['get']>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getSendersSenderIdQueryKey>
  >({
    queryKey: getSendersSenderIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .senders(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useSendersSenderId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.senders>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.senders>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.senders>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.senders>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getSendersSenderIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.senders>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getSendersSenderIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseSendersSenderId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.senders>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.senders>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.senders>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.senders>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getSendersSenderIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.senders>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getSendersSenderIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getDeleteSendersSenderIdMutationKey() {
  return ['senders', '/senders/{sender_id}', 'DELETE'] as const
}

export function getDeleteSendersSenderIdMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.senders>['delete']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.senders>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.senders>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.senders>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.senders>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteSendersSenderIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.senders(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteSendersSenderId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.senders>['delete']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.senders>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.senders>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.senders>['delete']>[0]
          options?: Parameters<ReturnType<typeof client.senders>['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteSendersSenderIdMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPatchSendersSenderIdMutationKey() {
  return ['senders', '/senders/{sender_id}', 'PATCH'] as const
}

export function getPatchSendersSenderIdMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.senders>['patch']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.senders>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.senders>['patch']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.senders>['patch']>[0]
      options?: Parameters<ReturnType<typeof client.senders>['patch']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchSendersSenderIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.senders(params).patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchSendersSenderId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.senders>['patch']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.senders>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.senders>['patch']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.senders>['patch']>[0]
          options?: Parameters<ReturnType<typeof client.senders>['patch']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPatchSendersSenderIdMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostSendersSenderIdResendVerificationMutationKey() {
  return ['senders', '/senders/{sender_id}/resend_verification', 'POST'] as const
}

export function getPostSendersSenderIdResendVerificationMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.senders>['resend_verification']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.senders>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.senders>['resend_verification']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.senders>['resend_verification']['post']>[0]
      options?: Parameters<ReturnType<typeof client.senders>['resend_verification']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostSendersSenderIdResendVerificationMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.senders(params).resend_verification.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostSendersSenderIdResendVerification<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.senders>['resend_verification']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.senders>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.senders>['resend_verification']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.senders>['resend_verification']['post']>[0]
          options?: Parameters<ReturnType<typeof client.senders>['resend_verification']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostSendersSenderIdResendVerificationMutationOptions<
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

export function getPostSsoCertificatesMutationKey() {
  return ['sso', '/sso/certificates', 'POST'] as const
}

export function getPostSsoCertificatesMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.sso.certificates.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.sso.certificates.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.sso.certificates.post>[0]
      options?: Parameters<typeof client.sso.certificates.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostSsoCertificatesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.sso.certificates.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostSsoCertificates<
  TError = Exclude<Awaited<ReturnType<typeof client.sso.certificates.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.sso.certificates.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.sso.certificates.post>[0]
          options?: Parameters<typeof client.sso.certificates.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostSsoCertificatesMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getSsoCertificatesCertIdQueryKey(
  params: Parameters<typeof client.sso.certificates>[0],
) {
  return ['sso', '/sso/certificates/{cert_id}', params] as const
}

export function getSsoCertificatesCertIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.sso.certificates>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.sso.certificates>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.sso.certificates>[0],
  options?: Parameters<ReturnType<typeof client.sso.certificates>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.sso.certificates>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getSsoCertificatesCertIdQueryKey>
  >({
    queryKey: getSsoCertificatesCertIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.sso
        .certificates(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useSsoCertificatesCertId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.sso.certificates>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.sso.certificates>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.sso.certificates>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.sso.certificates>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getSsoCertificatesCertIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.sso.certificates>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getSsoCertificatesCertIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseSsoCertificatesCertId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.sso.certificates>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.sso.certificates>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.sso.certificates>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.sso.certificates>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getSsoCertificatesCertIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.sso.certificates>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getSsoCertificatesCertIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getDeleteSsoCertificatesCertIdMutationKey() {
  return ['sso', '/sso/certificates/{cert_id}', 'DELETE'] as const
}

export function getDeleteSsoCertificatesCertIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.sso.certificates>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.sso.certificates>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.sso.certificates>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.sso.certificates>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.sso.certificates>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteSsoCertificatesCertIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.sso.certificates(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteSsoCertificatesCertId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.sso.certificates>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.sso.certificates>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.sso.certificates>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.sso.certificates>['delete']>[0]
          options?: Parameters<ReturnType<typeof client.sso.certificates>['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteSsoCertificatesCertIdMutationOptions<TError, TOnMutateResult>(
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

export function getPatchSsoCertificatesCertIdMutationKey() {
  return ['sso', '/sso/certificates/{cert_id}', 'PATCH'] as const
}

export function getPatchSsoCertificatesCertIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.sso.certificates>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.sso.certificates>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.sso.certificates>['patch']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.sso.certificates>['patch']>[0]
      options?: Parameters<ReturnType<typeof client.sso.certificates>['patch']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchSsoCertificatesCertIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.sso.certificates(params).patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchSsoCertificatesCertId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.sso.certificates>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.sso.certificates>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.sso.certificates>['patch']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.sso.certificates>['patch']>[0]
          options?: Parameters<ReturnType<typeof client.sso.certificates>['patch']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPatchSsoCertificatesCertIdMutationOptions<TError, TOnMutateResult>(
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

export function getSsoIntegrationsQueryKey(
  options?: Parameters<typeof client.sso.integrations.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['sso', '/sso/integrations', keyArgs] as const
}

export function getSsoIntegrationsQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.sso.integrations.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.sso.integrations.get>>['error'], null>,
>(options?: Parameters<typeof client.sso.integrations.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.sso.integrations.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getSsoIntegrationsQueryKey>
  >({
    queryKey: getSsoIntegrationsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.sso.integrations.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useSsoIntegrations<
  TData = Extract<Awaited<ReturnType<typeof client.sso.integrations.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.sso.integrations.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.sso.integrations.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getSsoIntegrationsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.sso.integrations.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getSsoIntegrationsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseSsoIntegrations<
  TData = Extract<Awaited<ReturnType<typeof client.sso.integrations.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.sso.integrations.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.sso.integrations.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getSsoIntegrationsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.sso.integrations.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getSsoIntegrationsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostSsoIntegrationsMutationKey() {
  return ['sso', '/sso/integrations', 'POST'] as const
}

export function getPostSsoIntegrationsMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.sso.integrations.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.sso.integrations.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.sso.integrations.post>[0]
      options?: Parameters<typeof client.sso.integrations.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostSsoIntegrationsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.sso.integrations.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostSsoIntegrations<
  TError = Exclude<Awaited<ReturnType<typeof client.sso.integrations.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.sso.integrations.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.sso.integrations.post>[0]
          options?: Parameters<typeof client.sso.integrations.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostSsoIntegrationsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getSsoIntegrationsIdQueryKey(
  params: Parameters<typeof client.sso.integrations>[0],
  options?: Parameters<ReturnType<typeof client.sso.integrations>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['sso', '/sso/integrations/{id}', params, keyArgs] as const
}

export function getSsoIntegrationsIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.sso.integrations>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.sso.integrations>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.sso.integrations>[0],
  options?: Parameters<ReturnType<typeof client.sso.integrations>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.sso.integrations>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getSsoIntegrationsIdQueryKey>
  >({
    queryKey: getSsoIntegrationsIdQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.sso
        .integrations(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useSsoIntegrationsId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.sso.integrations>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.sso.integrations>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.sso.integrations>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.sso.integrations>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getSsoIntegrationsIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.sso.integrations>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getSsoIntegrationsIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseSsoIntegrationsId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.sso.integrations>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.sso.integrations>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.sso.integrations>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.sso.integrations>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getSsoIntegrationsIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.sso.integrations>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getSsoIntegrationsIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getDeleteSsoIntegrationsIdMutationKey() {
  return ['sso', '/sso/integrations/{id}', 'DELETE'] as const
}

export function getDeleteSsoIntegrationsIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.sso.integrations>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.sso.integrations>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.sso.integrations>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.sso.integrations>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.sso.integrations>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteSsoIntegrationsIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.sso.integrations(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteSsoIntegrationsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.sso.integrations>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.sso.integrations>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.sso.integrations>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.sso.integrations>['delete']>[0]
          options?: Parameters<ReturnType<typeof client.sso.integrations>['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteSsoIntegrationsIdMutationOptions<TError, TOnMutateResult>(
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

export function getPatchSsoIntegrationsIdMutationKey() {
  return ['sso', '/sso/integrations/{id}', 'PATCH'] as const
}

export function getPatchSsoIntegrationsIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.sso.integrations>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.sso.integrations>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.sso.integrations>['patch']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.sso.integrations>['patch']>[0]
      options?: Parameters<ReturnType<typeof client.sso.integrations>['patch']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchSsoIntegrationsIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.sso.integrations(params).patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchSsoIntegrationsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.sso.integrations>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.sso.integrations>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.sso.integrations>['patch']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.sso.integrations>['patch']>[0]
          options?: Parameters<ReturnType<typeof client.sso.integrations>['patch']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPatchSsoIntegrationsIdMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getSsoIntegrationsIntegrationIdCertificatesQueryKey(
  params: Parameters<typeof client.sso.integrations>[0],
) {
  return ['sso', '/sso/integrations/{integration_id}/certificates', params] as const
}

export function getSsoIntegrationsIntegrationIdCertificatesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.sso.integrations>['certificates']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.sso.integrations>['certificates']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.sso.integrations>[0],
  options?: Parameters<ReturnType<typeof client.sso.integrations>['certificates']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.sso.integrations>['certificates']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getSsoIntegrationsIntegrationIdCertificatesQueryKey>
  >({
    queryKey: getSsoIntegrationsIntegrationIdCertificatesQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.sso
        .integrations(params)
        .certificates.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useSsoIntegrationsIntegrationIdCertificates<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.sso.integrations>['certificates']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.sso.integrations>['certificates']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.sso.integrations>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.sso.integrations>['certificates']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getSsoIntegrationsIntegrationIdCertificatesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.sso.integrations>['certificates']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getSsoIntegrationsIntegrationIdCertificatesQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseSsoIntegrationsIntegrationIdCertificates<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.sso.integrations>['certificates']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.sso.integrations>['certificates']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.sso.integrations>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.sso.integrations>['certificates']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getSsoIntegrationsIntegrationIdCertificatesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.sso.integrations>['certificates']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getSsoIntegrationsIntegrationIdCertificatesQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostSsoTeammatesMutationKey() {
  return ['sso', '/sso/teammates', 'POST'] as const
}

export function getPostSsoTeammatesMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.sso.teammates.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.sso.teammates.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.sso.teammates.post>[0]
      options?: Parameters<typeof client.sso.teammates.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostSsoTeammatesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.sso.teammates.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostSsoTeammates<
  TError = Exclude<Awaited<ReturnType<typeof client.sso.teammates.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.sso.teammates.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.sso.teammates.post>[0]
          options?: Parameters<typeof client.sso.teammates.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostSsoTeammatesMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPatchSsoTeammatesUsernameMutationKey() {
  return ['sso', '/sso/teammates/{username}', 'PATCH'] as const
}

export function getPatchSsoTeammatesUsernameMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.sso.teammates>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.sso.teammates>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.sso.teammates>['patch']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.sso.teammates>['patch']>[0]
      options?: Parameters<ReturnType<typeof client.sso.teammates>['patch']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchSsoTeammatesUsernameMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.sso.teammates(params).patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchSsoTeammatesUsername<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.sso.teammates>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.sso.teammates>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.sso.teammates>['patch']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.sso.teammates>['patch']>[0]
          options?: Parameters<ReturnType<typeof client.sso.teammates>['patch']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPatchSsoTeammatesUsernameMutationOptions<TError, TOnMutateResult>(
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

export function getStatsQueryKey(options: Parameters<typeof client.stats.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['stats', '/stats', keyArgs] as const
}

export function getStatsQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.stats.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.stats.get>>['error'], null>,
>(options: Parameters<typeof client.stats.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.stats.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getStatsQueryKey>
  >({
    queryKey: getStatsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.stats.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useStats<
  TData = Extract<Awaited<ReturnType<typeof client.stats.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.stats.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.stats.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getStatsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.stats.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getStatsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseStats<
  TData = Extract<Awaited<ReturnType<typeof client.stats.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.stats.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.stats.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getStatsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.stats.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getStatsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getSubusersQueryKey(options?: Parameters<typeof client.subusers.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['subusers', '/subusers', keyArgs] as const
}

export function getSubusersQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.subusers.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.subusers.get>>['error'], null>,
>(options?: Parameters<typeof client.subusers.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.subusers.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getSubusersQueryKey>
  >({
    queryKey: getSubusersQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.subusers.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useSubusers<
  TData = Extract<Awaited<ReturnType<typeof client.subusers.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.subusers.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.subusers.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getSubusersQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.subusers.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getSubusersQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseSubusers<
  TData = Extract<Awaited<ReturnType<typeof client.subusers.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.subusers.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.subusers.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getSubusersQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.subusers.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getSubusersQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostSubusersMutationKey() {
  return ['subusers', '/subusers', 'POST'] as const
}

export function getPostSubusersMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.subusers.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.subusers.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.subusers.post>[0]
      options?: Parameters<typeof client.subusers.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostSubusersMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.subusers.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostSubusers<
  TError = Exclude<Awaited<ReturnType<typeof client.subusers.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.subusers.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.subusers.post>[0]
          options?: Parameters<typeof client.subusers.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostSubusersMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getSubusersReputationsQueryKey(
  options?: Parameters<typeof client.subusers.reputations.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['subusers', '/subusers/reputations', keyArgs] as const
}

export function getSubusersReputationsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.subusers.reputations.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.subusers.reputations.get>>['error'], null>,
>(options?: Parameters<typeof client.subusers.reputations.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.subusers.reputations.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getSubusersReputationsQueryKey>
  >({
    queryKey: getSubusersReputationsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.subusers.reputations.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useSubusersReputations<
  TData = Extract<
    Awaited<ReturnType<typeof client.subusers.reputations.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.subusers.reputations.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.subusers.reputations.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getSubusersReputationsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.subusers.reputations.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getSubusersReputationsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseSubusersReputations<
  TData = Extract<
    Awaited<ReturnType<typeof client.subusers.reputations.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.subusers.reputations.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.subusers.reputations.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getSubusersReputationsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.subusers.reputations.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getSubusersReputationsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getSubusersStatsQueryKey(options: Parameters<typeof client.subusers.stats.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['subusers', '/subusers/stats', keyArgs] as const
}

export function getSubusersStatsQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.subusers.stats.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.subusers.stats.get>>['error'], null>,
>(options: Parameters<typeof client.subusers.stats.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.subusers.stats.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getSubusersStatsQueryKey>
  >({
    queryKey: getSubusersStatsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.subusers.stats.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useSubusersStats<
  TData = Extract<Awaited<ReturnType<typeof client.subusers.stats.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.subusers.stats.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.subusers.stats.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getSubusersStatsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.subusers.stats.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getSubusersStatsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseSubusersStats<
  TData = Extract<Awaited<ReturnType<typeof client.subusers.stats.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.subusers.stats.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.subusers.stats.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getSubusersStatsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.subusers.stats.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getSubusersStatsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getSubusersStatsMonthlyQueryKey(
  options: Parameters<typeof client.subusers.stats.monthly.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['subusers', '/subusers/stats/monthly', keyArgs] as const
}

export function getSubusersStatsMonthlyQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.subusers.stats.monthly.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.subusers.stats.monthly.get>>['error'], null>,
>(options: Parameters<typeof client.subusers.stats.monthly.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.subusers.stats.monthly.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getSubusersStatsMonthlyQueryKey>
  >({
    queryKey: getSubusersStatsMonthlyQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.subusers.stats.monthly.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useSubusersStatsMonthly<
  TData = Extract<
    Awaited<ReturnType<typeof client.subusers.stats.monthly.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.subusers.stats.monthly.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.subusers.stats.monthly.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getSubusersStatsMonthlyQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.subusers.stats.monthly.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getSubusersStatsMonthlyQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseSubusersStatsMonthly<
  TData = Extract<
    Awaited<ReturnType<typeof client.subusers.stats.monthly.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.subusers.stats.monthly.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.subusers.stats.monthly.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getSubusersStatsMonthlyQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.subusers.stats.monthly.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getSubusersStatsMonthlyQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getSubusersStatsSumsQueryKey(
  options: Parameters<typeof client.subusers.stats.sums.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['subusers', '/subusers/stats/sums', keyArgs] as const
}

export function getSubusersStatsSumsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.subusers.stats.sums.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.subusers.stats.sums.get>>['error'], null>,
>(options: Parameters<typeof client.subusers.stats.sums.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.subusers.stats.sums.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getSubusersStatsSumsQueryKey>
  >({
    queryKey: getSubusersStatsSumsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.subusers.stats.sums.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useSubusersStatsSums<
  TData = Extract<
    Awaited<ReturnType<typeof client.subusers.stats.sums.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.subusers.stats.sums.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.subusers.stats.sums.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getSubusersStatsSumsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.subusers.stats.sums.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getSubusersStatsSumsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseSubusersStatsSums<
  TData = Extract<
    Awaited<ReturnType<typeof client.subusers.stats.sums.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.subusers.stats.sums.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.subusers.stats.sums.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getSubusersStatsSumsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.subusers.stats.sums.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getSubusersStatsSumsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getDeleteSubusersSubuserNameMutationKey() {
  return ['subusers', '/subusers/{subuser_name}', 'DELETE'] as const
}

export function getDeleteSubusersSubuserNameMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.subusers>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.subusers>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.subusers>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.subusers>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.subusers>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteSubusersSubuserNameMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.subusers(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteSubusersSubuserName<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.subusers>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.subusers>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.subusers>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.subusers>['delete']>[0]
          options?: Parameters<ReturnType<typeof client.subusers>['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteSubusersSubuserNameMutationOptions<TError, TOnMutateResult>(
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

export function getPatchSubusersSubuserNameMutationKey() {
  return ['subusers', '/subusers/{subuser_name}', 'PATCH'] as const
}

export function getPatchSubusersSubuserNameMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.subusers>['patch']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.subusers>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.subusers>['patch']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.subusers>['patch']>[0]
      options?: Parameters<ReturnType<typeof client.subusers>['patch']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchSubusersSubuserNameMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.subusers(params).patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchSubusersSubuserName<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.subusers>['patch']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.subusers>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.subusers>['patch']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.subusers>['patch']>[0]
          options?: Parameters<ReturnType<typeof client.subusers>['patch']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPatchSubusersSubuserNameMutationOptions<TError, TOnMutateResult>(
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

export function getPutSubusersSubuserNameIpsMutationKey() {
  return ['subusers', '/subusers/{subuser_name}/ips', 'PUT'] as const
}

export function getPutSubusersSubuserNameIpsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.subusers>['ips']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.subusers>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.subusers>['ips']['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.subusers>['ips']['put']>[0]
      options?: Parameters<ReturnType<typeof client.subusers>['ips']['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutSubusersSubuserNameIpsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.subusers(params).ips.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutSubusersSubuserNameIps<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.subusers>['ips']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.subusers>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.subusers>['ips']['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.subusers>['ips']['put']>[0]
          options?: Parameters<ReturnType<typeof client.subusers>['ips']['put']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutSubusersSubuserNameIpsMutationOptions<TError, TOnMutateResult>(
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

export function getSubusersSubuserNameMonitorQueryKey(
  params: Parameters<typeof client.subusers>[0],
) {
  return ['subusers', '/subusers/{subuser_name}/monitor', params] as const
}

export function getSubusersSubuserNameMonitorQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.subusers>['monitor']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.subusers>['monitor']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.subusers>[0],
  options?: Parameters<ReturnType<typeof client.subusers>['monitor']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.subusers>['monitor']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getSubusersSubuserNameMonitorQueryKey>
  >({
    queryKey: getSubusersSubuserNameMonitorQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .subusers(params)
        .monitor.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useSubusersSubuserNameMonitor<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.subusers>['monitor']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.subusers>['monitor']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.subusers>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.subusers>['monitor']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getSubusersSubuserNameMonitorQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.subusers>['monitor']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getSubusersSubuserNameMonitorQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseSubusersSubuserNameMonitor<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.subusers>['monitor']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.subusers>['monitor']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.subusers>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.subusers>['monitor']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getSubusersSubuserNameMonitorQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.subusers>['monitor']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getSubusersSubuserNameMonitorQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPutSubusersSubuserNameMonitorMutationKey() {
  return ['subusers', '/subusers/{subuser_name}/monitor', 'PUT'] as const
}

export function getPutSubusersSubuserNameMonitorMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.subusers>['monitor']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.subusers>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.subusers>['monitor']['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.subusers>['monitor']['put']>[0]
      options?: Parameters<ReturnType<typeof client.subusers>['monitor']['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutSubusersSubuserNameMonitorMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.subusers(params).monitor.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutSubusersSubuserNameMonitor<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.subusers>['monitor']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.subusers>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.subusers>['monitor']['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.subusers>['monitor']['put']>[0]
          options?: Parameters<ReturnType<typeof client.subusers>['monitor']['put']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutSubusersSubuserNameMonitorMutationOptions<TError, TOnMutateResult>(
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

export function getPostSubusersSubuserNameMonitorMutationKey() {
  return ['subusers', '/subusers/{subuser_name}/monitor', 'POST'] as const
}

export function getPostSubusersSubuserNameMonitorMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.subusers>['monitor']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.subusers>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.subusers>['monitor']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.subusers>['monitor']['post']>[0]
      options?: Parameters<ReturnType<typeof client.subusers>['monitor']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostSubusersSubuserNameMonitorMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.subusers(params).monitor.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostSubusersSubuserNameMonitor<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.subusers>['monitor']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.subusers>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.subusers>['monitor']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.subusers>['monitor']['post']>[0]
          options?: Parameters<ReturnType<typeof client.subusers>['monitor']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostSubusersSubuserNameMonitorMutationOptions<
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

export function getDeleteSubusersSubuserNameMonitorMutationKey() {
  return ['subusers', '/subusers/{subuser_name}/monitor', 'DELETE'] as const
}

export function getDeleteSubusersSubuserNameMonitorMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.subusers>['monitor']['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.subusers>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.subusers>['monitor']['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.subusers>['monitor']['delete']>[0]
      options?: Parameters<ReturnType<typeof client.subusers>['monitor']['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteSubusersSubuserNameMonitorMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.subusers(params).monitor.delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteSubusersSubuserNameMonitor<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.subusers>['monitor']['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.subusers>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.subusers>['monitor']['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.subusers>['monitor']['delete']>[0]
          options?: Parameters<ReturnType<typeof client.subusers>['monitor']['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteSubusersSubuserNameMonitorMutationOptions<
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

export function getSubusersSubuserNameStatsMonthlyQueryKey(
  params: Parameters<typeof client.subusers>[0],
  options: Parameters<ReturnType<typeof client.subusers>['stats']['monthly']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['subusers', '/subusers/{subuser_name}/stats/monthly', params, keyArgs] as const
}

export function getSubusersSubuserNameStatsMonthlyQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.subusers>['stats']['monthly']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.subusers>['stats']['monthly']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.subusers>[0],
  options: Parameters<ReturnType<typeof client.subusers>['stats']['monthly']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.subusers>['stats']['monthly']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getSubusersSubuserNameStatsMonthlyQueryKey>
  >({
    queryKey: getSubusersSubuserNameStatsMonthlyQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .subusers(params)
        .stats.monthly.get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useSubusersSubuserNameStatsMonthly<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.subusers>['stats']['monthly']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.subusers>['stats']['monthly']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.subusers>[0],
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.subusers>['stats']['monthly']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getSubusersSubuserNameStatsMonthlyQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.subusers>['stats']['monthly']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getSubusersSubuserNameStatsMonthlyQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseSubusersSubuserNameStatsMonthly<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.subusers>['stats']['monthly']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.subusers>['stats']['monthly']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.subusers>[0],
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.subusers>['stats']['monthly']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getSubusersSubuserNameStatsMonthlyQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.subusers>['stats']['monthly']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getSubusersSubuserNameStatsMonthlyQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getSuppressionBlocksQueryKey(
  options?: Parameters<typeof client.suppression.blocks.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['suppression', '/suppression/blocks', keyArgs] as const
}

export function getSuppressionBlocksQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.suppression.blocks.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.suppression.blocks.get>>['error'], null>,
>(options?: Parameters<typeof client.suppression.blocks.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.suppression.blocks.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getSuppressionBlocksQueryKey>
  >({
    queryKey: getSuppressionBlocksQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.suppression.blocks.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useSuppressionBlocks<
  TData = Extract<
    Awaited<ReturnType<typeof client.suppression.blocks.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.suppression.blocks.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.suppression.blocks.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getSuppressionBlocksQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.suppression.blocks.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getSuppressionBlocksQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseSuppressionBlocks<
  TData = Extract<
    Awaited<ReturnType<typeof client.suppression.blocks.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.suppression.blocks.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.suppression.blocks.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getSuppressionBlocksQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.suppression.blocks.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getSuppressionBlocksQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getDeleteSuppressionBlocksMutationKey() {
  return ['suppression', '/suppression/blocks', 'DELETE'] as const
}

export function getDeleteSuppressionBlocksMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.suppression.blocks.delete>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.suppression.blocks.delete>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.suppression.blocks.delete>[0]
      options?: Parameters<typeof client.suppression.blocks.delete>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteSuppressionBlocksMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.suppression.blocks.delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteSuppressionBlocks<
  TError = Exclude<Awaited<ReturnType<typeof client.suppression.blocks.delete>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.suppression.blocks.delete>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<typeof client.suppression.blocks.delete>[0]
          options?: Parameters<typeof client.suppression.blocks.delete>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteSuppressionBlocksMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getSuppressionBlocksEmailQueryKey(
  params: Parameters<typeof client.suppression.blocks>[0],
) {
  return ['suppression', '/suppression/blocks/{email}', params] as const
}

export function getSuppressionBlocksEmailQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.suppression.blocks>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.suppression.blocks>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.suppression.blocks>[0],
  options?: Parameters<ReturnType<typeof client.suppression.blocks>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.suppression.blocks>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getSuppressionBlocksEmailQueryKey>
  >({
    queryKey: getSuppressionBlocksEmailQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.suppression
        .blocks(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useSuppressionBlocksEmail<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.suppression.blocks>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.suppression.blocks>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.suppression.blocks>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.suppression.blocks>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getSuppressionBlocksEmailQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.suppression.blocks>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getSuppressionBlocksEmailQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseSuppressionBlocksEmail<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.suppression.blocks>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.suppression.blocks>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.suppression.blocks>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.suppression.blocks>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getSuppressionBlocksEmailQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.suppression.blocks>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getSuppressionBlocksEmailQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getDeleteSuppressionBlocksEmailMutationKey() {
  return ['suppression', '/suppression/blocks/{email}', 'DELETE'] as const
}

export function getDeleteSuppressionBlocksEmailMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.suppression.blocks>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.suppression.blocks>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.suppression.blocks>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.suppression.blocks>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.suppression.blocks>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteSuppressionBlocksEmailMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.suppression.blocks(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteSuppressionBlocksEmail<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.suppression.blocks>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.suppression.blocks>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.suppression.blocks>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.suppression.blocks>['delete']>[0]
          options?: Parameters<ReturnType<typeof client.suppression.blocks>['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteSuppressionBlocksEmailMutationOptions<TError, TOnMutateResult>(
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

export function getSuppressionBouncesQueryKey(
  options: Parameters<typeof client.suppression.bounces.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['suppression', '/suppression/bounces', keyArgs] as const
}

export function getSuppressionBouncesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.suppression.bounces.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.suppression.bounces.get>>['error'], null>,
>(options: Parameters<typeof client.suppression.bounces.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.suppression.bounces.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getSuppressionBouncesQueryKey>
  >({
    queryKey: getSuppressionBouncesQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.suppression.bounces.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useSuppressionBounces<
  TData = Extract<
    Awaited<ReturnType<typeof client.suppression.bounces.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.suppression.bounces.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.suppression.bounces.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getSuppressionBouncesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.suppression.bounces.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getSuppressionBouncesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseSuppressionBounces<
  TData = Extract<
    Awaited<ReturnType<typeof client.suppression.bounces.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.suppression.bounces.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.suppression.bounces.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getSuppressionBouncesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.suppression.bounces.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getSuppressionBouncesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getDeleteSuppressionBouncesMutationKey() {
  return ['suppression', '/suppression/bounces', 'DELETE'] as const
}

export function getDeleteSuppressionBouncesMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.suppression.bounces.delete>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.suppression.bounces.delete>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.suppression.bounces.delete>[0]
      options?: Parameters<typeof client.suppression.bounces.delete>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteSuppressionBouncesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.suppression.bounces.delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteSuppressionBounces<
  TError = Exclude<Awaited<ReturnType<typeof client.suppression.bounces.delete>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.suppression.bounces.delete>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<typeof client.suppression.bounces.delete>[0]
          options?: Parameters<typeof client.suppression.bounces.delete>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteSuppressionBouncesMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getSuppressionBouncesEmailQueryKey(
  params: Parameters<typeof client.suppression.bounces>[0],
) {
  return ['suppression', '/suppression/bounces/{email}', params] as const
}

export function getSuppressionBouncesEmailQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.suppression.bounces>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.suppression.bounces>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.suppression.bounces>[0],
  options?: Parameters<ReturnType<typeof client.suppression.bounces>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.suppression.bounces>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getSuppressionBouncesEmailQueryKey>
  >({
    queryKey: getSuppressionBouncesEmailQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.suppression
        .bounces(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useSuppressionBouncesEmail<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.suppression.bounces>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.suppression.bounces>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.suppression.bounces>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.suppression.bounces>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getSuppressionBouncesEmailQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.suppression.bounces>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getSuppressionBouncesEmailQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseSuppressionBouncesEmail<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.suppression.bounces>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.suppression.bounces>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.suppression.bounces>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.suppression.bounces>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getSuppressionBouncesEmailQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.suppression.bounces>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getSuppressionBouncesEmailQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getDeleteSuppressionBouncesEmailMutationKey() {
  return ['suppression', '/suppression/bounces/{email}', 'DELETE'] as const
}

export function getDeleteSuppressionBouncesEmailMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.suppression.bounces>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.suppression.bounces>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.suppression.bounces>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.suppression.bounces>['delete']>[0]
      options: Parameters<ReturnType<typeof client.suppression.bounces>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteSuppressionBouncesEmailMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.suppression.bounces(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteSuppressionBouncesEmail<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.suppression.bounces>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.suppression.bounces>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.suppression.bounces>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.suppression.bounces>['delete']>[0]
          options: Parameters<ReturnType<typeof client.suppression.bounces>['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteSuppressionBouncesEmailMutationOptions<TError, TOnMutateResult>(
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

export function getSuppressionInvalidEmailsQueryKey(
  options?: Parameters<typeof client.suppression.invalid_emails.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['suppression', '/suppression/invalid_emails', keyArgs] as const
}

export function getSuppressionInvalidEmailsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.suppression.invalid_emails.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.suppression.invalid_emails.get>>['error'],
    null
  >,
>(options?: Parameters<typeof client.suppression.invalid_emails.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.suppression.invalid_emails.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getSuppressionInvalidEmailsQueryKey>
  >({
    queryKey: getSuppressionInvalidEmailsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.suppression.invalid_emails.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useSuppressionInvalidEmails<
  TData = Extract<
    Awaited<ReturnType<typeof client.suppression.invalid_emails.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.suppression.invalid_emails.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.suppression.invalid_emails.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getSuppressionInvalidEmailsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.suppression.invalid_emails.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getSuppressionInvalidEmailsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseSuppressionInvalidEmails<
  TData = Extract<
    Awaited<ReturnType<typeof client.suppression.invalid_emails.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.suppression.invalid_emails.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.suppression.invalid_emails.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getSuppressionInvalidEmailsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.suppression.invalid_emails.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getSuppressionInvalidEmailsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getDeleteSuppressionInvalidEmailsMutationKey() {
  return ['suppression', '/suppression/invalid_emails', 'DELETE'] as const
}

export function getDeleteSuppressionInvalidEmailsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.suppression.invalid_emails.delete>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.suppression.invalid_emails.delete>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.suppression.invalid_emails.delete>[0]
      options?: Parameters<typeof client.suppression.invalid_emails.delete>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteSuppressionInvalidEmailsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.suppression.invalid_emails.delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteSuppressionInvalidEmails<
  TError = Exclude<
    Awaited<ReturnType<typeof client.suppression.invalid_emails.delete>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.suppression.invalid_emails.delete>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<typeof client.suppression.invalid_emails.delete>[0]
          options?: Parameters<typeof client.suppression.invalid_emails.delete>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteSuppressionInvalidEmailsMutationOptions<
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

export function getSuppressionInvalidEmailsEmailQueryKey(
  params: Parameters<typeof client.suppression.invalid_emails>[0],
) {
  return ['suppression', '/suppression/invalid_emails/{email}', params] as const
}

export function getSuppressionInvalidEmailsEmailQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.suppression.invalid_emails>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.suppression.invalid_emails>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.suppression.invalid_emails>[0],
  options?: Parameters<ReturnType<typeof client.suppression.invalid_emails>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.suppression.invalid_emails>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getSuppressionInvalidEmailsEmailQueryKey>
  >({
    queryKey: getSuppressionInvalidEmailsEmailQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.suppression
        .invalid_emails(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useSuppressionInvalidEmailsEmail<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.suppression.invalid_emails>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.suppression.invalid_emails>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.suppression.invalid_emails>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.suppression.invalid_emails>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getSuppressionInvalidEmailsEmailQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.suppression.invalid_emails>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getSuppressionInvalidEmailsEmailQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseSuppressionInvalidEmailsEmail<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.suppression.invalid_emails>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.suppression.invalid_emails>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.suppression.invalid_emails>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.suppression.invalid_emails>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getSuppressionInvalidEmailsEmailQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.suppression.invalid_emails>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getSuppressionInvalidEmailsEmailQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getDeleteSuppressionInvalidEmailsEmailMutationKey() {
  return ['suppression', '/suppression/invalid_emails/{email}', 'DELETE'] as const
}

export function getDeleteSuppressionInvalidEmailsEmailMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.suppression.invalid_emails>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.suppression.invalid_emails>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.suppression.invalid_emails>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.suppression.invalid_emails>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.suppression.invalid_emails>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteSuppressionInvalidEmailsEmailMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.suppression.invalid_emails(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteSuppressionInvalidEmailsEmail<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.suppression.invalid_emails>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.suppression.invalid_emails>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.suppression.invalid_emails>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.suppression.invalid_emails>['delete']>[0]
          options?: Parameters<ReturnType<typeof client.suppression.invalid_emails>['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteSuppressionInvalidEmailsEmailMutationOptions<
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

export function getSuppressionSpamReportsQueryKey(
  options?: Parameters<typeof client.suppression.spam_reports.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['suppression', '/suppression/spam_reports', keyArgs] as const
}

export function getSuppressionSpamReportsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.suppression.spam_reports.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.suppression.spam_reports.get>>['error'], null>,
>(options?: Parameters<typeof client.suppression.spam_reports.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.suppression.spam_reports.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getSuppressionSpamReportsQueryKey>
  >({
    queryKey: getSuppressionSpamReportsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.suppression.spam_reports.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useSuppressionSpamReports<
  TData = Extract<
    Awaited<ReturnType<typeof client.suppression.spam_reports.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.suppression.spam_reports.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.suppression.spam_reports.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getSuppressionSpamReportsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.suppression.spam_reports.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getSuppressionSpamReportsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseSuppressionSpamReports<
  TData = Extract<
    Awaited<ReturnType<typeof client.suppression.spam_reports.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.suppression.spam_reports.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.suppression.spam_reports.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getSuppressionSpamReportsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.suppression.spam_reports.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getSuppressionSpamReportsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getDeleteSuppressionSpamReportsMutationKey() {
  return ['suppression', '/suppression/spam_reports', 'DELETE'] as const
}

export function getDeleteSuppressionSpamReportsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.suppression.spam_reports.delete>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.suppression.spam_reports.delete>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.suppression.spam_reports.delete>[0]
      options?: Parameters<typeof client.suppression.spam_reports.delete>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteSuppressionSpamReportsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.suppression.spam_reports.delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteSuppressionSpamReports<
  TError = Exclude<
    Awaited<ReturnType<typeof client.suppression.spam_reports.delete>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.suppression.spam_reports.delete>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<typeof client.suppression.spam_reports.delete>[0]
          options?: Parameters<typeof client.suppression.spam_reports.delete>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteSuppressionSpamReportsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getSuppressionSpamReportsEmailQueryKey(
  params: Parameters<typeof client.suppression.spam_reports>[0],
) {
  return ['suppression', '/suppression/spam_reports/{email}', params] as const
}

export function getSuppressionSpamReportsEmailQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.suppression.spam_reports>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.suppression.spam_reports>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.suppression.spam_reports>[0],
  options?: Parameters<ReturnType<typeof client.suppression.spam_reports>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.suppression.spam_reports>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getSuppressionSpamReportsEmailQueryKey>
  >({
    queryKey: getSuppressionSpamReportsEmailQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.suppression
        .spam_reports(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useSuppressionSpamReportsEmail<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.suppression.spam_reports>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.suppression.spam_reports>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.suppression.spam_reports>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.suppression.spam_reports>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getSuppressionSpamReportsEmailQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.suppression.spam_reports>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getSuppressionSpamReportsEmailQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseSuppressionSpamReportsEmail<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.suppression.spam_reports>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.suppression.spam_reports>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.suppression.spam_reports>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.suppression.spam_reports>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getSuppressionSpamReportsEmailQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.suppression.spam_reports>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getSuppressionSpamReportsEmailQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getDeleteSuppressionSpamReportsEmailMutationKey() {
  return ['suppression', '/suppression/spam_reports/{email}', 'DELETE'] as const
}

export function getDeleteSuppressionSpamReportsEmailMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.suppression.spam_reports>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.suppression.spam_reports>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.suppression.spam_reports>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.suppression.spam_reports>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.suppression.spam_reports>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteSuppressionSpamReportsEmailMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.suppression.spam_reports(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteSuppressionSpamReportsEmail<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.suppression.spam_reports>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.suppression.spam_reports>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.suppression.spam_reports>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.suppression.spam_reports>['delete']>[0]
          options?: Parameters<ReturnType<typeof client.suppression.spam_reports>['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteSuppressionSpamReportsEmailMutationOptions<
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

export function getSuppressionUnsubscribesQueryKey(
  options?: Parameters<typeof client.suppression.unsubscribes.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['suppression', '/suppression/unsubscribes', keyArgs] as const
}

export function getSuppressionUnsubscribesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.suppression.unsubscribes.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.suppression.unsubscribes.get>>['error'], null>,
>(options?: Parameters<typeof client.suppression.unsubscribes.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.suppression.unsubscribes.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getSuppressionUnsubscribesQueryKey>
  >({
    queryKey: getSuppressionUnsubscribesQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.suppression.unsubscribes.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useSuppressionUnsubscribes<
  TData = Extract<
    Awaited<ReturnType<typeof client.suppression.unsubscribes.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.suppression.unsubscribes.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.suppression.unsubscribes.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getSuppressionUnsubscribesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.suppression.unsubscribes.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getSuppressionUnsubscribesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseSuppressionUnsubscribes<
  TData = Extract<
    Awaited<ReturnType<typeof client.suppression.unsubscribes.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.suppression.unsubscribes.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.suppression.unsubscribes.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getSuppressionUnsubscribesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.suppression.unsubscribes.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getSuppressionUnsubscribesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getTeammatesQueryKey(options?: Parameters<typeof client.teammates.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['teammates', '/teammates', keyArgs] as const
}

export function getTeammatesQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.teammates.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.teammates.get>>['error'], null>,
>(options?: Parameters<typeof client.teammates.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.teammates.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getTeammatesQueryKey>
  >({
    queryKey: getTeammatesQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.teammates.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useTeammates<
  TData = Extract<Awaited<ReturnType<typeof client.teammates.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.teammates.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.teammates.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getTeammatesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.teammates.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getTeammatesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseTeammates<
  TData = Extract<Awaited<ReturnType<typeof client.teammates.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.teammates.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.teammates.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getTeammatesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.teammates.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getTeammatesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostTeammatesMutationKey() {
  return ['teammates', '/teammates', 'POST'] as const
}

export function getPostTeammatesMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.teammates.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.teammates.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.teammates.post>[0]
      options?: Parameters<typeof client.teammates.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostTeammatesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.teammates.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostTeammates<
  TError = Exclude<Awaited<ReturnType<typeof client.teammates.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.teammates.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.teammates.post>[0]
          options?: Parameters<typeof client.teammates.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostTeammatesMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getTeammatesPendingQueryKey() {
  return ['teammates', '/teammates/pending'] as const
}

export function getTeammatesPendingQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.teammates.pending.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.teammates.pending.get>>['error'], null>,
>(options?: Parameters<typeof client.teammates.pending.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.teammates.pending.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getTeammatesPendingQueryKey>
  >({
    queryKey: getTeammatesPendingQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.teammates.pending.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useTeammatesPending<
  TData = Extract<
    Awaited<ReturnType<typeof client.teammates.pending.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.teammates.pending.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.teammates.pending.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getTeammatesPendingQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.teammates.pending.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getTeammatesPendingQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseTeammatesPending<
  TData = Extract<
    Awaited<ReturnType<typeof client.teammates.pending.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.teammates.pending.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.teammates.pending.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getTeammatesPendingQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.teammates.pending.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getTeammatesPendingQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getDeleteTeammatesPendingTokenMutationKey() {
  return ['teammates', '/teammates/pending/{token}', 'DELETE'] as const
}

export function getDeleteTeammatesPendingTokenMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.teammates.pending>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.teammates.pending>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.teammates.pending>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.teammates.pending>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.teammates.pending>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteTeammatesPendingTokenMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.teammates.pending(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteTeammatesPendingToken<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.teammates.pending>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.teammates.pending>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.teammates.pending>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.teammates.pending>['delete']>[0]
          options?: Parameters<ReturnType<typeof client.teammates.pending>['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteTeammatesPendingTokenMutationOptions<TError, TOnMutateResult>(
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

export function getPostTeammatesPendingTokenResendMutationKey() {
  return ['teammates', '/teammates/pending/{token}/resend', 'POST'] as const
}

export function getPostTeammatesPendingTokenResendMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.teammates.pending>['resend']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.teammates.pending>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.teammates.pending>['resend']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.teammates.pending>['resend']['post']>[0]
      options?: Parameters<ReturnType<typeof client.teammates.pending>['resend']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostTeammatesPendingTokenResendMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.teammates.pending(params).resend.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostTeammatesPendingTokenResend<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.teammates.pending>['resend']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.teammates.pending>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.teammates.pending>['resend']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.teammates.pending>['resend']['post']>[0]
          options?: Parameters<ReturnType<typeof client.teammates.pending>['resend']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostTeammatesPendingTokenResendMutationOptions<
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

export function getTeammatesUsernameQueryKey(params: Parameters<typeof client.teammates>[0]) {
  return ['teammates', '/teammates/{username}', params] as const
}

export function getTeammatesUsernameQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.teammates>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.teammates>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.teammates>[0],
  options?: Parameters<ReturnType<typeof client.teammates>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.teammates>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getTeammatesUsernameQueryKey>
  >({
    queryKey: getTeammatesUsernameQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .teammates(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useTeammatesUsername<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.teammates>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.teammates>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.teammates>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.teammates>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getTeammatesUsernameQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.teammates>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getTeammatesUsernameQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseTeammatesUsername<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.teammates>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.teammates>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.teammates>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.teammates>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getTeammatesUsernameQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.teammates>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getTeammatesUsernameQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getDeleteTeammatesUsernameMutationKey() {
  return ['teammates', '/teammates/{username}', 'DELETE'] as const
}

export function getDeleteTeammatesUsernameMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.teammates>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.teammates>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.teammates>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.teammates>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.teammates>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteTeammatesUsernameMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.teammates(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteTeammatesUsername<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.teammates>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.teammates>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.teammates>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.teammates>['delete']>[0]
          options?: Parameters<ReturnType<typeof client.teammates>['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteTeammatesUsernameMutationOptions<TError, TOnMutateResult>(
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

export function getPatchTeammatesUsernameMutationKey() {
  return ['teammates', '/teammates/{username}', 'PATCH'] as const
}

export function getPatchTeammatesUsernameMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.teammates>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.teammates>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.teammates>['patch']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.teammates>['patch']>[0]
      options?: Parameters<ReturnType<typeof client.teammates>['patch']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchTeammatesUsernameMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.teammates(params).patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchTeammatesUsername<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.teammates>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.teammates>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.teammates>['patch']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.teammates>['patch']>[0]
          options?: Parameters<ReturnType<typeof client.teammates>['patch']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPatchTeammatesUsernameMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getTemplatesQueryKey(options: Parameters<typeof client.templates.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['templates', '/templates', keyArgs] as const
}

export function getTemplatesQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.templates.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.templates.get>>['error'], null>,
>(options: Parameters<typeof client.templates.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.templates.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getTemplatesQueryKey>
  >({
    queryKey: getTemplatesQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.templates.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useTemplates<
  TData = Extract<Awaited<ReturnType<typeof client.templates.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.templates.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.templates.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getTemplatesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.templates.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getTemplatesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseTemplates<
  TData = Extract<Awaited<ReturnType<typeof client.templates.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.templates.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.templates.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getTemplatesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.templates.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getTemplatesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostTemplatesMutationKey() {
  return ['templates', '/templates', 'POST'] as const
}

export function getPostTemplatesMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.templates.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.templates.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.templates.post>[0]
      options?: Parameters<typeof client.templates.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostTemplatesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.templates.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostTemplates<
  TError = Exclude<Awaited<ReturnType<typeof client.templates.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.templates.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.templates.post>[0]
          options?: Parameters<typeof client.templates.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostTemplatesMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getTemplatesTemplateIdQueryKey(params: Parameters<typeof client.templates>[0]) {
  return ['templates', '/templates/{template_id}', params] as const
}

export function getTemplatesTemplateIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.templates>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.templates>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.templates>[0],
  options?: Parameters<ReturnType<typeof client.templates>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.templates>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getTemplatesTemplateIdQueryKey>
  >({
    queryKey: getTemplatesTemplateIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .templates(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useTemplatesTemplateId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.templates>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.templates>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.templates>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.templates>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getTemplatesTemplateIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.templates>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getTemplatesTemplateIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseTemplatesTemplateId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.templates>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.templates>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.templates>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.templates>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getTemplatesTemplateIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.templates>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getTemplatesTemplateIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostTemplatesTemplateIdMutationKey() {
  return ['templates', '/templates/{template_id}', 'POST'] as const
}

export function getPostTemplatesTemplateIdMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.templates>['post']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.templates>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.templates>['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.templates>['post']>[0]
      options?: Parameters<ReturnType<typeof client.templates>['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostTemplatesTemplateIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.templates(params).post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostTemplatesTemplateId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.templates>['post']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.templates>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.templates>['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.templates>['post']>[0]
          options?: Parameters<ReturnType<typeof client.templates>['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostTemplatesTemplateIdMutationOptions<TError, TOnMutateResult>(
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

export function getDeleteTemplatesTemplateIdMutationKey() {
  return ['templates', '/templates/{template_id}', 'DELETE'] as const
}

export function getDeleteTemplatesTemplateIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.templates>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.templates>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.templates>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.templates>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.templates>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteTemplatesTemplateIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.templates(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteTemplatesTemplateId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.templates>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.templates>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.templates>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.templates>['delete']>[0]
          options?: Parameters<ReturnType<typeof client.templates>['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteTemplatesTemplateIdMutationOptions<TError, TOnMutateResult>(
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

export function getPatchTemplatesTemplateIdMutationKey() {
  return ['templates', '/templates/{template_id}', 'PATCH'] as const
}

export function getPatchTemplatesTemplateIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.templates>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.templates>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.templates>['patch']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.templates>['patch']>[0]
      options?: Parameters<ReturnType<typeof client.templates>['patch']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchTemplatesTemplateIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.templates(params).patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchTemplatesTemplateId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.templates>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.templates>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.templates>['patch']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.templates>['patch']>[0]
          options?: Parameters<ReturnType<typeof client.templates>['patch']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPatchTemplatesTemplateIdMutationOptions<TError, TOnMutateResult>(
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

export function getPostTemplatesTemplateIdVersionsMutationKey() {
  return ['templates', '/templates/{template_id}/versions', 'POST'] as const
}

export function getPostTemplatesTemplateIdVersionsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.templates>['versions']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.templates>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.templates>['versions']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.templates>['versions']['post']>[0]
      options?: Parameters<ReturnType<typeof client.templates>['versions']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostTemplatesTemplateIdVersionsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.templates(params).versions.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostTemplatesTemplateIdVersions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.templates>['versions']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.templates>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.templates>['versions']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.templates>['versions']['post']>[0]
          options?: Parameters<ReturnType<typeof client.templates>['versions']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostTemplatesTemplateIdVersionsMutationOptions<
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

export function getTemplatesTemplateIdVersionsVersionIdQueryKey(
  params: Parameters<typeof client.templates>[0],
  params2: Parameters<ReturnType<typeof client.templates>['versions']>[0],
) {
  return ['templates', '/templates/{template_id}/versions/{version_id}', params, params2] as const
}

export function getTemplatesTemplateIdVersionsVersionIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.templates>['versions']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.templates>['versions']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.templates>[0],
  params2: Parameters<ReturnType<typeof client.templates>['versions']>[0],
  options?: Parameters<ReturnType<ReturnType<typeof client.templates>['versions']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.templates>['versions']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getTemplatesTemplateIdVersionsVersionIdQueryKey>
  >({
    queryKey: getTemplatesTemplateIdVersionsVersionIdQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .templates(params)
        .versions(params2)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useTemplatesTemplateIdVersionsVersionId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.templates>['versions']>['get']>>,
    { error: null }
  >['data'],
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
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client.templates>['versions']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getTemplatesTemplateIdVersionsVersionIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.templates>['versions']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getTemplatesTemplateIdVersionsVersionIdQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseTemplatesTemplateIdVersionsVersionId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.templates>['versions']>['get']>>,
    { error: null }
  >['data'],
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
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client.templates>['versions']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getTemplatesTemplateIdVersionsVersionIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.templates>['versions']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getTemplatesTemplateIdVersionsVersionIdQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getDeleteTemplatesTemplateIdVersionsVersionIdMutationKey() {
  return ['templates', '/templates/{template_id}/versions/{version_id}', 'DELETE'] as const
}

export function getDeleteTemplatesTemplateIdVersionsVersionIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.templates>['versions']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.templates>[0],
  params2: Parameters<ReturnType<typeof client.templates>['versions']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.templates>['versions']>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<ReturnType<typeof client.templates>['versions']>['delete']>[0]
      options?: Parameters<ReturnType<ReturnType<typeof client.templates>['versions']>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteTemplatesTemplateIdVersionsVersionIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.templates(params).versions(params2).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteTemplatesTemplateIdVersionsVersionId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.templates>['versions']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.templates>[0],
  params2: Parameters<ReturnType<typeof client.templates>['versions']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<typeof client.templates>['versions']>['delete']>
          >,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<
            ReturnType<ReturnType<typeof client.templates>['versions']>['delete']
          >[0]
          options?: Parameters<
            ReturnType<ReturnType<typeof client.templates>['versions']>['delete']
          >[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteTemplatesTemplateIdVersionsVersionIdMutationOptions<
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

export function getPatchTemplatesTemplateIdVersionsVersionIdMutationKey() {
  return ['templates', '/templates/{template_id}/versions/{version_id}', 'PATCH'] as const
}

export function getPatchTemplatesTemplateIdVersionsVersionIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.templates>['versions']>['patch']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.templates>[0],
  params2: Parameters<ReturnType<typeof client.templates>['versions']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.templates>['versions']>['patch']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<ReturnType<typeof client.templates>['versions']>['patch']>[0]
      options?: Parameters<ReturnType<ReturnType<typeof client.templates>['versions']>['patch']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchTemplatesTemplateIdVersionsVersionIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.templates(params).versions(params2).patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchTemplatesTemplateIdVersionsVersionId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.templates>['versions']>['patch']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.templates>[0],
  params2: Parameters<ReturnType<typeof client.templates>['versions']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client.templates>['versions']>['patch']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<ReturnType<typeof client.templates>['versions']>['patch']>[0]
          options?: Parameters<
            ReturnType<ReturnType<typeof client.templates>['versions']>['patch']
          >[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPatchTemplatesTemplateIdVersionsVersionIdMutationOptions<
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

export function getPostTemplatesTemplateIdVersionsVersionIdActivateMutationKey() {
  return ['templates', '/templates/{template_id}/versions/{version_id}/activate', 'POST'] as const
}

export function getPostTemplatesTemplateIdVersionsVersionIdActivateMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.templates>['versions']>['activate']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.templates>[0],
  params2: Parameters<ReturnType<typeof client.templates>['versions']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client.templates>['versions']>['activate']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<ReturnType<typeof client.templates>['versions']>['activate']['post']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.templates>['versions']>['activate']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostTemplatesTemplateIdVersionsVersionIdActivateMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .templates(params)
        .versions(params2)
        .activate.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostTemplatesTemplateIdVersionsVersionIdActivate<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.templates>['versions']>['activate']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.templates>[0],
  params2: Parameters<ReturnType<typeof client.templates>['versions']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<typeof client.templates>['versions']>['activate']['post']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<
            ReturnType<ReturnType<typeof client.templates>['versions']>['activate']['post']
          >[0]
          options?: Parameters<
            ReturnType<ReturnType<typeof client.templates>['versions']>['activate']['post']
          >[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostTemplatesTemplateIdVersionsVersionIdActivateMutationOptions<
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

export function getTrackingSettingsQueryKey() {
  return ['tracking_settings', '/tracking_settings'] as const
}

export function getTrackingSettingsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.tracking_settings.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.tracking_settings.get>>['error'], null>,
>(options?: Parameters<typeof client.tracking_settings.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.tracking_settings.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getTrackingSettingsQueryKey>
  >({
    queryKey: getTrackingSettingsQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.tracking_settings.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useTrackingSettings<
  TData = Extract<
    Awaited<ReturnType<typeof client.tracking_settings.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.tracking_settings.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.tracking_settings.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getTrackingSettingsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.tracking_settings.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getTrackingSettingsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseTrackingSettings<
  TData = Extract<
    Awaited<ReturnType<typeof client.tracking_settings.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.tracking_settings.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.tracking_settings.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getTrackingSettingsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.tracking_settings.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getTrackingSettingsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getTrackingSettingsClickQueryKey() {
  return ['tracking_settings', '/tracking_settings/click'] as const
}

export function getTrackingSettingsClickQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.tracking_settings.click.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.tracking_settings.click.get>>['error'], null>,
>(options?: Parameters<typeof client.tracking_settings.click.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.tracking_settings.click.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getTrackingSettingsClickQueryKey>
  >({
    queryKey: getTrackingSettingsClickQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.tracking_settings.click.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useTrackingSettingsClick<
  TData = Extract<
    Awaited<ReturnType<typeof client.tracking_settings.click.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.tracking_settings.click.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.tracking_settings.click.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getTrackingSettingsClickQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.tracking_settings.click.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getTrackingSettingsClickQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseTrackingSettingsClick<
  TData = Extract<
    Awaited<ReturnType<typeof client.tracking_settings.click.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.tracking_settings.click.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.tracking_settings.click.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getTrackingSettingsClickQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.tracking_settings.click.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getTrackingSettingsClickQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPatchTrackingSettingsClickMutationKey() {
  return ['tracking_settings', '/tracking_settings/click', 'PATCH'] as const
}

export function getPatchTrackingSettingsClickMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.tracking_settings.click.patch>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.tracking_settings.click.patch>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.tracking_settings.click.patch>[0]
      options?: Parameters<typeof client.tracking_settings.click.patch>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchTrackingSettingsClickMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.tracking_settings.click.patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchTrackingSettingsClick<
  TError = Exclude<Awaited<ReturnType<typeof client.tracking_settings.click.patch>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.tracking_settings.click.patch>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<typeof client.tracking_settings.click.patch>[0]
          options?: Parameters<typeof client.tracking_settings.click.patch>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPatchTrackingSettingsClickMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getTrackingSettingsGoogleAnalyticsQueryKey() {
  return ['tracking_settings', '/tracking_settings/google_analytics'] as const
}

export function getTrackingSettingsGoogleAnalyticsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.tracking_settings.google_analytics.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.tracking_settings.google_analytics.get>>['error'],
    null
  >,
>(options?: Parameters<typeof client.tracking_settings.google_analytics.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.tracking_settings.google_analytics.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getTrackingSettingsGoogleAnalyticsQueryKey>
  >({
    queryKey: getTrackingSettingsGoogleAnalyticsQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.tracking_settings.google_analytics.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useTrackingSettingsGoogleAnalytics<
  TData = Extract<
    Awaited<ReturnType<typeof client.tracking_settings.google_analytics.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.tracking_settings.google_analytics.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.tracking_settings.google_analytics.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getTrackingSettingsGoogleAnalyticsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.tracking_settings.google_analytics.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getTrackingSettingsGoogleAnalyticsQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseTrackingSettingsGoogleAnalytics<
  TData = Extract<
    Awaited<ReturnType<typeof client.tracking_settings.google_analytics.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.tracking_settings.google_analytics.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.tracking_settings.google_analytics.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getTrackingSettingsGoogleAnalyticsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.tracking_settings.google_analytics.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getTrackingSettingsGoogleAnalyticsQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPatchTrackingSettingsGoogleAnalyticsMutationKey() {
  return ['tracking_settings', '/tracking_settings/google_analytics', 'PATCH'] as const
}

export function getPatchTrackingSettingsGoogleAnalyticsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.tracking_settings.google_analytics.patch>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.tracking_settings.google_analytics.patch>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.tracking_settings.google_analytics.patch>[0]
      options?: Parameters<typeof client.tracking_settings.google_analytics.patch>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchTrackingSettingsGoogleAnalyticsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.tracking_settings.google_analytics.patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchTrackingSettingsGoogleAnalytics<
  TError = Exclude<
    Awaited<ReturnType<typeof client.tracking_settings.google_analytics.patch>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.tracking_settings.google_analytics.patch>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<typeof client.tracking_settings.google_analytics.patch>[0]
          options?: Parameters<typeof client.tracking_settings.google_analytics.patch>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPatchTrackingSettingsGoogleAnalyticsMutationOptions<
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

export function getTrackingSettingsOpenQueryKey() {
  return ['tracking_settings', '/tracking_settings/open'] as const
}

export function getTrackingSettingsOpenQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.tracking_settings.open.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.tracking_settings.open.get>>['error'], null>,
>(options?: Parameters<typeof client.tracking_settings.open.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.tracking_settings.open.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getTrackingSettingsOpenQueryKey>
  >({
    queryKey: getTrackingSettingsOpenQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.tracking_settings.open.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useTrackingSettingsOpen<
  TData = Extract<
    Awaited<ReturnType<typeof client.tracking_settings.open.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.tracking_settings.open.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.tracking_settings.open.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getTrackingSettingsOpenQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.tracking_settings.open.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getTrackingSettingsOpenQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseTrackingSettingsOpen<
  TData = Extract<
    Awaited<ReturnType<typeof client.tracking_settings.open.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.tracking_settings.open.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.tracking_settings.open.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getTrackingSettingsOpenQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.tracking_settings.open.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getTrackingSettingsOpenQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPatchTrackingSettingsOpenMutationKey() {
  return ['tracking_settings', '/tracking_settings/open', 'PATCH'] as const
}

export function getPatchTrackingSettingsOpenMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.tracking_settings.open.patch>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.tracking_settings.open.patch>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.tracking_settings.open.patch>[0]
      options?: Parameters<typeof client.tracking_settings.open.patch>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchTrackingSettingsOpenMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.tracking_settings.open.patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchTrackingSettingsOpen<
  TError = Exclude<Awaited<ReturnType<typeof client.tracking_settings.open.patch>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.tracking_settings.open.patch>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<typeof client.tracking_settings.open.patch>[0]
          options?: Parameters<typeof client.tracking_settings.open.patch>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPatchTrackingSettingsOpenMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getTrackingSettingsSubscriptionQueryKey() {
  return ['tracking_settings', '/tracking_settings/subscription'] as const
}

export function getTrackingSettingsSubscriptionQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.tracking_settings.subscription.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.tracking_settings.subscription.get>>['error'],
    null
  >,
>(options?: Parameters<typeof client.tracking_settings.subscription.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.tracking_settings.subscription.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getTrackingSettingsSubscriptionQueryKey>
  >({
    queryKey: getTrackingSettingsSubscriptionQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.tracking_settings.subscription.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useTrackingSettingsSubscription<
  TData = Extract<
    Awaited<ReturnType<typeof client.tracking_settings.subscription.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.tracking_settings.subscription.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.tracking_settings.subscription.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getTrackingSettingsSubscriptionQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.tracking_settings.subscription.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getTrackingSettingsSubscriptionQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseTrackingSettingsSubscription<
  TData = Extract<
    Awaited<ReturnType<typeof client.tracking_settings.subscription.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.tracking_settings.subscription.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.tracking_settings.subscription.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getTrackingSettingsSubscriptionQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.tracking_settings.subscription.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getTrackingSettingsSubscriptionQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPatchTrackingSettingsSubscriptionMutationKey() {
  return ['tracking_settings', '/tracking_settings/subscription', 'PATCH'] as const
}

export function getPatchTrackingSettingsSubscriptionMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.tracking_settings.subscription.patch>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.tracking_settings.subscription.patch>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.tracking_settings.subscription.patch>[0]
      options?: Parameters<typeof client.tracking_settings.subscription.patch>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchTrackingSettingsSubscriptionMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.tracking_settings.subscription.patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchTrackingSettingsSubscription<
  TError = Exclude<
    Awaited<ReturnType<typeof client.tracking_settings.subscription.patch>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.tracking_settings.subscription.patch>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<typeof client.tracking_settings.subscription.patch>[0]
          options?: Parameters<typeof client.tracking_settings.subscription.patch>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPatchTrackingSettingsSubscriptionMutationOptions<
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

export function getUserAccountQueryKey() {
  return ['user', '/user/account'] as const
}

export function getUserAccountQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.user.account.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.user.account.get>>['error'], null>,
>(options?: Parameters<typeof client.user.account.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.user.account.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getUserAccountQueryKey>
  >({
    queryKey: getUserAccountQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.user.account.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useUserAccount<
  TData = Extract<Awaited<ReturnType<typeof client.user.account.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.user.account.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.user.account.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getUserAccountQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.user.account.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getUserAccountQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseUserAccount<
  TData = Extract<Awaited<ReturnType<typeof client.user.account.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.user.account.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.user.account.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getUserAccountQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.user.account.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getUserAccountQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getUserCreditsQueryKey() {
  return ['user', '/user/credits'] as const
}

export function getUserCreditsQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.user.credits.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.user.credits.get>>['error'], null>,
>(options?: Parameters<typeof client.user.credits.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.user.credits.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getUserCreditsQueryKey>
  >({
    queryKey: getUserCreditsQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.user.credits.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useUserCredits<
  TData = Extract<Awaited<ReturnType<typeof client.user.credits.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.user.credits.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.user.credits.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getUserCreditsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.user.credits.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getUserCreditsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseUserCredits<
  TData = Extract<Awaited<ReturnType<typeof client.user.credits.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.user.credits.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.user.credits.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getUserCreditsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.user.credits.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getUserCreditsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getUserEmailQueryKey() {
  return ['user', '/user/email'] as const
}

export function getUserEmailQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.user.email.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.user.email.get>>['error'], null>,
>(options?: Parameters<typeof client.user.email.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.user.email.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getUserEmailQueryKey>
  >({
    queryKey: getUserEmailQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.user.email.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useUserEmail<
  TData = Extract<Awaited<ReturnType<typeof client.user.email.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.user.email.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.user.email.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getUserEmailQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.user.email.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getUserEmailQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseUserEmail<
  TData = Extract<Awaited<ReturnType<typeof client.user.email.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.user.email.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.user.email.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getUserEmailQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.user.email.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getUserEmailQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPutUserEmailMutationKey() {
  return ['user', '/user/email', 'PUT'] as const
}

export function getPutUserEmailMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.user.email.put>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.user.email.put>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.user.email.put>[0]
      options?: Parameters<typeof client.user.email.put>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutUserEmailMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.user.email.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutUserEmail<
  TError = Exclude<Awaited<ReturnType<typeof client.user.email.put>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.user.email.put>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.user.email.put>[0]
          options?: Parameters<typeof client.user.email.put>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutUserEmailMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPutUserPasswordMutationKey() {
  return ['user', '/user/password', 'PUT'] as const
}

export function getPutUserPasswordMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.user.password.put>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.user.password.put>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.user.password.put>[0]
      options?: Parameters<typeof client.user.password.put>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutUserPasswordMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.user.password.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutUserPassword<
  TError = Exclude<Awaited<ReturnType<typeof client.user.password.put>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.user.password.put>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.user.password.put>[0]
          options?: Parameters<typeof client.user.password.put>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutUserPasswordMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getUserProfileQueryKey() {
  return ['user', '/user/profile'] as const
}

export function getUserProfileQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.user.profile.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.user.profile.get>>['error'], null>,
>(options?: Parameters<typeof client.user.profile.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.user.profile.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getUserProfileQueryKey>
  >({
    queryKey: getUserProfileQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.user.profile.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useUserProfile<
  TData = Extract<Awaited<ReturnType<typeof client.user.profile.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.user.profile.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.user.profile.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getUserProfileQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.user.profile.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getUserProfileQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseUserProfile<
  TData = Extract<Awaited<ReturnType<typeof client.user.profile.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.user.profile.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.user.profile.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getUserProfileQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.user.profile.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getUserProfileQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPatchUserProfileMutationKey() {
  return ['user', '/user/profile', 'PATCH'] as const
}

export function getPatchUserProfileMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.user.profile.patch>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.user.profile.patch>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.user.profile.patch>[0]
      options?: Parameters<typeof client.user.profile.patch>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchUserProfileMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.user.profile.patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchUserProfile<
  TError = Exclude<Awaited<ReturnType<typeof client.user.profile.patch>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.user.profile.patch>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.user.profile.patch>[0]
          options?: Parameters<typeof client.user.profile.patch>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPatchUserProfileMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getUserScheduledSendsQueryKey() {
  return ['user', '/user/scheduled_sends'] as const
}

export function getUserScheduledSendsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.user.scheduled_sends.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.user.scheduled_sends.get>>['error'], null>,
>(options?: Parameters<typeof client.user.scheduled_sends.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.user.scheduled_sends.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getUserScheduledSendsQueryKey>
  >({
    queryKey: getUserScheduledSendsQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.user.scheduled_sends.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useUserScheduledSends<
  TData = Extract<
    Awaited<ReturnType<typeof client.user.scheduled_sends.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.user.scheduled_sends.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.user.scheduled_sends.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getUserScheduledSendsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.user.scheduled_sends.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getUserScheduledSendsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseUserScheduledSends<
  TData = Extract<
    Awaited<ReturnType<typeof client.user.scheduled_sends.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.user.scheduled_sends.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.user.scheduled_sends.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getUserScheduledSendsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.user.scheduled_sends.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getUserScheduledSendsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostUserScheduledSendsMutationKey() {
  return ['user', '/user/scheduled_sends', 'POST'] as const
}

export function getPostUserScheduledSendsMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.user.scheduled_sends.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.user.scheduled_sends.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.user.scheduled_sends.post>[0]
      options?: Parameters<typeof client.user.scheduled_sends.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostUserScheduledSendsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.user.scheduled_sends.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostUserScheduledSends<
  TError = Exclude<Awaited<ReturnType<typeof client.user.scheduled_sends.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.user.scheduled_sends.post>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<typeof client.user.scheduled_sends.post>[0]
          options?: Parameters<typeof client.user.scheduled_sends.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostUserScheduledSendsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getUserScheduledSendsBatchIdQueryKey(
  params: Parameters<typeof client.user.scheduled_sends>[0],
) {
  return ['user', '/user/scheduled_sends/{batch_id}', params] as const
}

export function getUserScheduledSendsBatchIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.user.scheduled_sends>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.user.scheduled_sends>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.user.scheduled_sends>[0],
  options?: Parameters<ReturnType<typeof client.user.scheduled_sends>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.user.scheduled_sends>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getUserScheduledSendsBatchIdQueryKey>
  >({
    queryKey: getUserScheduledSendsBatchIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.user
        .scheduled_sends(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useUserScheduledSendsBatchId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.user.scheduled_sends>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.user.scheduled_sends>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.user.scheduled_sends>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.user.scheduled_sends>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getUserScheduledSendsBatchIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.user.scheduled_sends>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getUserScheduledSendsBatchIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseUserScheduledSendsBatchId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.user.scheduled_sends>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.user.scheduled_sends>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.user.scheduled_sends>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.user.scheduled_sends>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getUserScheduledSendsBatchIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.user.scheduled_sends>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getUserScheduledSendsBatchIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getDeleteUserScheduledSendsBatchIdMutationKey() {
  return ['user', '/user/scheduled_sends/{batch_id}', 'DELETE'] as const
}

export function getDeleteUserScheduledSendsBatchIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.user.scheduled_sends>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.user.scheduled_sends>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.user.scheduled_sends>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.user.scheduled_sends>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.user.scheduled_sends>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteUserScheduledSendsBatchIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.user.scheduled_sends(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteUserScheduledSendsBatchId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.user.scheduled_sends>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.user.scheduled_sends>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.user.scheduled_sends>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.user.scheduled_sends>['delete']>[0]
          options?: Parameters<ReturnType<typeof client.user.scheduled_sends>['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteUserScheduledSendsBatchIdMutationOptions<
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

export function getPatchUserScheduledSendsBatchIdMutationKey() {
  return ['user', '/user/scheduled_sends/{batch_id}', 'PATCH'] as const
}

export function getPatchUserScheduledSendsBatchIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.user.scheduled_sends>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.user.scheduled_sends>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.user.scheduled_sends>['patch']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.user.scheduled_sends>['patch']>[0]
      options?: Parameters<ReturnType<typeof client.user.scheduled_sends>['patch']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchUserScheduledSendsBatchIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.user.scheduled_sends(params).patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchUserScheduledSendsBatchId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.user.scheduled_sends>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.user.scheduled_sends>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.user.scheduled_sends>['patch']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.user.scheduled_sends>['patch']>[0]
          options?: Parameters<ReturnType<typeof client.user.scheduled_sends>['patch']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPatchUserScheduledSendsBatchIdMutationOptions<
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

export function getUserSettingsEnforcedTlsQueryKey() {
  return ['user', '/user/settings/enforced_tls'] as const
}

export function getUserSettingsEnforcedTlsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.user.settings.enforced_tls.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.user.settings.enforced_tls.get>>['error'],
    null
  >,
>(options?: Parameters<typeof client.user.settings.enforced_tls.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.user.settings.enforced_tls.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getUserSettingsEnforcedTlsQueryKey>
  >({
    queryKey: getUserSettingsEnforcedTlsQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.user.settings.enforced_tls.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useUserSettingsEnforcedTls<
  TData = Extract<
    Awaited<ReturnType<typeof client.user.settings.enforced_tls.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.user.settings.enforced_tls.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.user.settings.enforced_tls.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getUserSettingsEnforcedTlsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.user.settings.enforced_tls.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getUserSettingsEnforcedTlsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseUserSettingsEnforcedTls<
  TData = Extract<
    Awaited<ReturnType<typeof client.user.settings.enforced_tls.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.user.settings.enforced_tls.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.user.settings.enforced_tls.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getUserSettingsEnforcedTlsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.user.settings.enforced_tls.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getUserSettingsEnforcedTlsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPatchUserSettingsEnforcedTlsMutationKey() {
  return ['user', '/user/settings/enforced_tls', 'PATCH'] as const
}

export function getPatchUserSettingsEnforcedTlsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.user.settings.enforced_tls.patch>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.user.settings.enforced_tls.patch>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.user.settings.enforced_tls.patch>[0]
      options?: Parameters<typeof client.user.settings.enforced_tls.patch>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchUserSettingsEnforcedTlsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.user.settings.enforced_tls.patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchUserSettingsEnforcedTls<
  TError = Exclude<
    Awaited<ReturnType<typeof client.user.settings.enforced_tls.patch>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.user.settings.enforced_tls.patch>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<typeof client.user.settings.enforced_tls.patch>[0]
          options?: Parameters<typeof client.user.settings.enforced_tls.patch>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPatchUserSettingsEnforcedTlsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getUserUsernameQueryKey() {
  return ['user', '/user/username'] as const
}

export function getUserUsernameQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.user.username.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.user.username.get>>['error'], null>,
>(options?: Parameters<typeof client.user.username.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.user.username.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getUserUsernameQueryKey>
  >({
    queryKey: getUserUsernameQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.user.username.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useUserUsername<
  TData = Extract<Awaited<ReturnType<typeof client.user.username.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.user.username.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.user.username.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getUserUsernameQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.user.username.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getUserUsernameQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseUserUsername<
  TData = Extract<Awaited<ReturnType<typeof client.user.username.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.user.username.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.user.username.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getUserUsernameQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.user.username.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getUserUsernameQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPutUserUsernameMutationKey() {
  return ['user', '/user/username', 'PUT'] as const
}

export function getPutUserUsernameMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.user.username.put>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.user.username.put>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.user.username.put>[0]
      options?: Parameters<typeof client.user.username.put>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutUserUsernameMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.user.username.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutUserUsername<
  TError = Exclude<Awaited<ReturnType<typeof client.user.username.put>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.user.username.put>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.user.username.put>[0]
          options?: Parameters<typeof client.user.username.put>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutUserUsernameMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getUserWebhooksEventSettingsQueryKey() {
  return ['user', '/user/webhooks/event/settings'] as const
}

export function getUserWebhooksEventSettingsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.user.webhooks.event.settings.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.user.webhooks.event.settings.get>>['error'],
    null
  >,
>(options?: Parameters<typeof client.user.webhooks.event.settings.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.user.webhooks.event.settings.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getUserWebhooksEventSettingsQueryKey>
  >({
    queryKey: getUserWebhooksEventSettingsQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.user.webhooks.event.settings.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useUserWebhooksEventSettings<
  TData = Extract<
    Awaited<ReturnType<typeof client.user.webhooks.event.settings.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.user.webhooks.event.settings.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.user.webhooks.event.settings.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getUserWebhooksEventSettingsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.user.webhooks.event.settings.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getUserWebhooksEventSettingsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseUserWebhooksEventSettings<
  TData = Extract<
    Awaited<ReturnType<typeof client.user.webhooks.event.settings.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.user.webhooks.event.settings.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.user.webhooks.event.settings.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getUserWebhooksEventSettingsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.user.webhooks.event.settings.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getUserWebhooksEventSettingsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPatchUserWebhooksEventSettingsMutationKey() {
  return ['user', '/user/webhooks/event/settings', 'PATCH'] as const
}

export function getPatchUserWebhooksEventSettingsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.user.webhooks.event.settings.patch>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.user.webhooks.event.settings.patch>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.user.webhooks.event.settings.patch>[0]
      options?: Parameters<typeof client.user.webhooks.event.settings.patch>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchUserWebhooksEventSettingsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.user.webhooks.event.settings.patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchUserWebhooksEventSettings<
  TError = Exclude<
    Awaited<ReturnType<typeof client.user.webhooks.event.settings.patch>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.user.webhooks.event.settings.patch>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<typeof client.user.webhooks.event.settings.patch>[0]
          options?: Parameters<typeof client.user.webhooks.event.settings.patch>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPatchUserWebhooksEventSettingsMutationOptions<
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

export function getUserWebhooksEventSettingsSignedQueryKey() {
  return ['user', '/user/webhooks/event/settings/signed'] as const
}

export function getUserWebhooksEventSettingsSignedQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.user.webhooks.event.settings.signed.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.user.webhooks.event.settings.signed.get>>['error'],
    null
  >,
>(options?: Parameters<typeof client.user.webhooks.event.settings.signed.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.user.webhooks.event.settings.signed.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getUserWebhooksEventSettingsSignedQueryKey>
  >({
    queryKey: getUserWebhooksEventSettingsSignedQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.user.webhooks.event.settings.signed.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useUserWebhooksEventSettingsSigned<
  TData = Extract<
    Awaited<ReturnType<typeof client.user.webhooks.event.settings.signed.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.user.webhooks.event.settings.signed.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.user.webhooks.event.settings.signed.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getUserWebhooksEventSettingsSignedQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.user.webhooks.event.settings.signed.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getUserWebhooksEventSettingsSignedQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseUserWebhooksEventSettingsSigned<
  TData = Extract<
    Awaited<ReturnType<typeof client.user.webhooks.event.settings.signed.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.user.webhooks.event.settings.signed.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.user.webhooks.event.settings.signed.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getUserWebhooksEventSettingsSignedQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.user.webhooks.event.settings.signed.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getUserWebhooksEventSettingsSignedQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPatchUserWebhooksEventSettingsSignedMutationKey() {
  return ['user', '/user/webhooks/event/settings/signed', 'PATCH'] as const
}

export function getPatchUserWebhooksEventSettingsSignedMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.user.webhooks.event.settings.signed.patch>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.user.webhooks.event.settings.signed.patch>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.user.webhooks.event.settings.signed.patch>[0]
      options?: Parameters<typeof client.user.webhooks.event.settings.signed.patch>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchUserWebhooksEventSettingsSignedMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.user.webhooks.event.settings.signed.patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchUserWebhooksEventSettingsSigned<
  TError = Exclude<
    Awaited<ReturnType<typeof client.user.webhooks.event.settings.signed.patch>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.user.webhooks.event.settings.signed.patch>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<typeof client.user.webhooks.event.settings.signed.patch>[0]
          options?: Parameters<typeof client.user.webhooks.event.settings.signed.patch>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPatchUserWebhooksEventSettingsSignedMutationOptions<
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

export function getPostUserWebhooksEventTestMutationKey() {
  return ['user', '/user/webhooks/event/test', 'POST'] as const
}

export function getPostUserWebhooksEventTestMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.user.webhooks.event.test.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.user.webhooks.event.test.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.user.webhooks.event.test.post>[0]
      options?: Parameters<typeof client.user.webhooks.event.test.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostUserWebhooksEventTestMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.user.webhooks.event.test.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostUserWebhooksEventTest<
  TError = Exclude<Awaited<ReturnType<typeof client.user.webhooks.event.test.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.user.webhooks.event.test.post>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<typeof client.user.webhooks.event.test.post>[0]
          options?: Parameters<typeof client.user.webhooks.event.test.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostUserWebhooksEventTestMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getUserWebhooksParseSettingsQueryKey() {
  return ['user', '/user/webhooks/parse/settings'] as const
}

export function getUserWebhooksParseSettingsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.user.webhooks.parse.settings.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.user.webhooks.parse.settings.get>>['error'],
    null
  >,
>(options?: Parameters<typeof client.user.webhooks.parse.settings.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.user.webhooks.parse.settings.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getUserWebhooksParseSettingsQueryKey>
  >({
    queryKey: getUserWebhooksParseSettingsQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.user.webhooks.parse.settings.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useUserWebhooksParseSettings<
  TData = Extract<
    Awaited<ReturnType<typeof client.user.webhooks.parse.settings.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.user.webhooks.parse.settings.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.user.webhooks.parse.settings.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getUserWebhooksParseSettingsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.user.webhooks.parse.settings.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getUserWebhooksParseSettingsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseUserWebhooksParseSettings<
  TData = Extract<
    Awaited<ReturnType<typeof client.user.webhooks.parse.settings.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.user.webhooks.parse.settings.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.user.webhooks.parse.settings.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getUserWebhooksParseSettingsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.user.webhooks.parse.settings.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getUserWebhooksParseSettingsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostUserWebhooksParseSettingsMutationKey() {
  return ['user', '/user/webhooks/parse/settings', 'POST'] as const
}

export function getPostUserWebhooksParseSettingsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.user.webhooks.parse.settings.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.user.webhooks.parse.settings.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.user.webhooks.parse.settings.post>[0]
      options?: Parameters<typeof client.user.webhooks.parse.settings.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostUserWebhooksParseSettingsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.user.webhooks.parse.settings.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostUserWebhooksParseSettings<
  TError = Exclude<
    Awaited<ReturnType<typeof client.user.webhooks.parse.settings.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.user.webhooks.parse.settings.post>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<typeof client.user.webhooks.parse.settings.post>[0]
          options?: Parameters<typeof client.user.webhooks.parse.settings.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostUserWebhooksParseSettingsMutationOptions<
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

export function getUserWebhooksParseSettingsHostnameQueryKey(
  params: Parameters<typeof client.user.webhooks.parse.settings>[0],
) {
  return ['user', '/user/webhooks/parse/settings/{hostname}', params] as const
}

export function getUserWebhooksParseSettingsHostnameQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.user.webhooks.parse.settings>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.user.webhooks.parse.settings>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.user.webhooks.parse.settings>[0],
  options?: Parameters<ReturnType<typeof client.user.webhooks.parse.settings>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.user.webhooks.parse.settings>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getUserWebhooksParseSettingsHostnameQueryKey>
  >({
    queryKey: getUserWebhooksParseSettingsHostnameQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.user.webhooks.parse
        .settings(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useUserWebhooksParseSettingsHostname<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.user.webhooks.parse.settings>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.user.webhooks.parse.settings>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.user.webhooks.parse.settings>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.user.webhooks.parse.settings>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getUserWebhooksParseSettingsHostnameQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.user.webhooks.parse.settings>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getUserWebhooksParseSettingsHostnameQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseUserWebhooksParseSettingsHostname<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.user.webhooks.parse.settings>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.user.webhooks.parse.settings>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.user.webhooks.parse.settings>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.user.webhooks.parse.settings>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getUserWebhooksParseSettingsHostnameQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.user.webhooks.parse.settings>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getUserWebhooksParseSettingsHostnameQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getDeleteUserWebhooksParseSettingsHostnameMutationKey() {
  return ['user', '/user/webhooks/parse/settings/{hostname}', 'DELETE'] as const
}

export function getDeleteUserWebhooksParseSettingsHostnameMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.user.webhooks.parse.settings>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.user.webhooks.parse.settings>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.user.webhooks.parse.settings>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.user.webhooks.parse.settings>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.user.webhooks.parse.settings>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteUserWebhooksParseSettingsHostnameMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.user.webhooks.parse
        .settings(params)
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteUserWebhooksParseSettingsHostname<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.user.webhooks.parse.settings>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.user.webhooks.parse.settings>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.user.webhooks.parse.settings>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.user.webhooks.parse.settings>['delete']>[0]
          options?: Parameters<ReturnType<typeof client.user.webhooks.parse.settings>['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteUserWebhooksParseSettingsHostnameMutationOptions<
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

export function getPatchUserWebhooksParseSettingsHostnameMutationKey() {
  return ['user', '/user/webhooks/parse/settings/{hostname}', 'PATCH'] as const
}

export function getPatchUserWebhooksParseSettingsHostnameMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.user.webhooks.parse.settings>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.user.webhooks.parse.settings>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.user.webhooks.parse.settings>['patch']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.user.webhooks.parse.settings>['patch']>[0]
      options?: Parameters<ReturnType<typeof client.user.webhooks.parse.settings>['patch']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchUserWebhooksParseSettingsHostnameMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.user.webhooks.parse.settings(params).patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchUserWebhooksParseSettingsHostname<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.user.webhooks.parse.settings>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.user.webhooks.parse.settings>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.user.webhooks.parse.settings>['patch']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.user.webhooks.parse.settings>['patch']>[0]
          options?: Parameters<ReturnType<typeof client.user.webhooks.parse.settings>['patch']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPatchUserWebhooksParseSettingsHostnameMutationOptions<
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

export function getUserWebhooksParseStatsQueryKey(
  options: Parameters<typeof client.user.webhooks.parse.stats.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['user', '/user/webhooks/parse/stats', keyArgs] as const
}

export function getUserWebhooksParseStatsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.user.webhooks.parse.stats.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.user.webhooks.parse.stats.get>>['error'], null>,
>(options: Parameters<typeof client.user.webhooks.parse.stats.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.user.webhooks.parse.stats.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getUserWebhooksParseStatsQueryKey>
  >({
    queryKey: getUserWebhooksParseStatsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.user.webhooks.parse.stats.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useUserWebhooksParseStats<
  TData = Extract<
    Awaited<ReturnType<typeof client.user.webhooks.parse.stats.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.user.webhooks.parse.stats.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.user.webhooks.parse.stats.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getUserWebhooksParseStatsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.user.webhooks.parse.stats.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getUserWebhooksParseStatsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseUserWebhooksParseStats<
  TData = Extract<
    Awaited<ReturnType<typeof client.user.webhooks.parse.stats.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.user.webhooks.parse.stats.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.user.webhooks.parse.stats.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getUserWebhooksParseStatsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.user.webhooks.parse.stats.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getUserWebhooksParseStatsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostValidationsEmailMutationKey() {
  return ['validations', '/validations/email', 'POST'] as const
}

export function getPostValidationsEmailMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.validations.email.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.validations.email.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.validations.email.post>[0]
      options?: Parameters<typeof client.validations.email.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostValidationsEmailMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.validations.email.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostValidationsEmail<
  TError = Exclude<Awaited<ReturnType<typeof client.validations.email.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.validations.email.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.validations.email.post>[0]
          options?: Parameters<typeof client.validations.email.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostValidationsEmailMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getVerifiedSendersQueryKey(
  options?: Parameters<typeof client.verified_senders.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['verified_senders', '/verified_senders', keyArgs] as const
}

export function getVerifiedSendersQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.verified_senders.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.verified_senders.get>>['error'], null>,
>(options?: Parameters<typeof client.verified_senders.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.verified_senders.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getVerifiedSendersQueryKey>
  >({
    queryKey: getVerifiedSendersQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.verified_senders.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useVerifiedSenders<
  TData = Extract<Awaited<ReturnType<typeof client.verified_senders.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.verified_senders.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.verified_senders.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getVerifiedSendersQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.verified_senders.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getVerifiedSendersQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseVerifiedSenders<
  TData = Extract<Awaited<ReturnType<typeof client.verified_senders.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.verified_senders.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.verified_senders.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getVerifiedSendersQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.verified_senders.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getVerifiedSendersQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostVerifiedSendersMutationKey() {
  return ['verified_senders', '/verified_senders', 'POST'] as const
}

export function getPostVerifiedSendersMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.verified_senders.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.verified_senders.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.verified_senders.post>[0]
      options?: Parameters<typeof client.verified_senders.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostVerifiedSendersMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.verified_senders.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostVerifiedSenders<
  TError = Exclude<Awaited<ReturnType<typeof client.verified_senders.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.verified_senders.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.verified_senders.post>[0]
          options?: Parameters<typeof client.verified_senders.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostVerifiedSendersMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getVerifiedSendersDomainsQueryKey() {
  return ['verified_senders', '/verified_senders/domains'] as const
}

export function getVerifiedSendersDomainsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.verified_senders.domains.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.verified_senders.domains.get>>['error'], null>,
>(options?: Parameters<typeof client.verified_senders.domains.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.verified_senders.domains.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getVerifiedSendersDomainsQueryKey>
  >({
    queryKey: getVerifiedSendersDomainsQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.verified_senders.domains.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useVerifiedSendersDomains<
  TData = Extract<
    Awaited<ReturnType<typeof client.verified_senders.domains.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.verified_senders.domains.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.verified_senders.domains.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getVerifiedSendersDomainsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.verified_senders.domains.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getVerifiedSendersDomainsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseVerifiedSendersDomains<
  TData = Extract<
    Awaited<ReturnType<typeof client.verified_senders.domains.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.verified_senders.domains.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.verified_senders.domains.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getVerifiedSendersDomainsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.verified_senders.domains.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getVerifiedSendersDomainsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostVerifiedSendersResendIdMutationKey() {
  return ['verified_senders', '/verified_senders/resend/{id}', 'POST'] as const
}

export function getPostVerifiedSendersResendIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.verified_senders.resend>['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.verified_senders.resend>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.verified_senders.resend>['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.verified_senders.resend>['post']>[0]
      options?: Parameters<ReturnType<typeof client.verified_senders.resend>['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostVerifiedSendersResendIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.verified_senders.resend(params).post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostVerifiedSendersResendId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.verified_senders.resend>['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.verified_senders.resend>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.verified_senders.resend>['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.verified_senders.resend>['post']>[0]
          options?: Parameters<ReturnType<typeof client.verified_senders.resend>['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostVerifiedSendersResendIdMutationOptions<TError, TOnMutateResult>(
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

export function getVerifiedSendersStepsCompletedQueryKey() {
  return ['verified_senders', '/verified_senders/steps_completed'] as const
}

export function getVerifiedSendersStepsCompletedQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.verified_senders.steps_completed.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.verified_senders.steps_completed.get>>['error'],
    null
  >,
>(options?: Parameters<typeof client.verified_senders.steps_completed.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.verified_senders.steps_completed.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getVerifiedSendersStepsCompletedQueryKey>
  >({
    queryKey: getVerifiedSendersStepsCompletedQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.verified_senders.steps_completed.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useVerifiedSendersStepsCompleted<
  TData = Extract<
    Awaited<ReturnType<typeof client.verified_senders.steps_completed.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.verified_senders.steps_completed.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.verified_senders.steps_completed.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getVerifiedSendersStepsCompletedQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.verified_senders.steps_completed.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getVerifiedSendersStepsCompletedQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseVerifiedSendersStepsCompleted<
  TData = Extract<
    Awaited<ReturnType<typeof client.verified_senders.steps_completed.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.verified_senders.steps_completed.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.verified_senders.steps_completed.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getVerifiedSendersStepsCompletedQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.verified_senders.steps_completed.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getVerifiedSendersStepsCompletedQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getVerifiedSendersVerifyTokenQueryKey(
  params: Parameters<typeof client.verified_senders.verify>[0],
) {
  return ['verified_senders', '/verified_senders/verify/{token}', params] as const
}

export function getVerifiedSendersVerifyTokenQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.verified_senders.verify>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.verified_senders.verify>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.verified_senders.verify>[0],
  options?: Parameters<ReturnType<typeof client.verified_senders.verify>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.verified_senders.verify>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getVerifiedSendersVerifyTokenQueryKey>
  >({
    queryKey: getVerifiedSendersVerifyTokenQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.verified_senders
        .verify(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useVerifiedSendersVerifyToken<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.verified_senders.verify>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.verified_senders.verify>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.verified_senders.verify>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.verified_senders.verify>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getVerifiedSendersVerifyTokenQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.verified_senders.verify>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getVerifiedSendersVerifyTokenQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseVerifiedSendersVerifyToken<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.verified_senders.verify>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.verified_senders.verify>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.verified_senders.verify>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.verified_senders.verify>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getVerifiedSendersVerifyTokenQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.verified_senders.verify>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getVerifiedSendersVerifyTokenQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getDeleteVerifiedSendersIdMutationKey() {
  return ['verified_senders', '/verified_senders/{id}', 'DELETE'] as const
}

export function getDeleteVerifiedSendersIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.verified_senders>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.verified_senders>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.verified_senders>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.verified_senders>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.verified_senders>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteVerifiedSendersIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.verified_senders(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteVerifiedSendersId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.verified_senders>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.verified_senders>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.verified_senders>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.verified_senders>['delete']>[0]
          options?: Parameters<ReturnType<typeof client.verified_senders>['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteVerifiedSendersIdMutationOptions<TError, TOnMutateResult>(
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

export function getPatchVerifiedSendersIdMutationKey() {
  return ['verified_senders', '/verified_senders/{id}', 'PATCH'] as const
}

export function getPatchVerifiedSendersIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.verified_senders>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.verified_senders>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.verified_senders>['patch']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.verified_senders>['patch']>[0]
      options?: Parameters<ReturnType<typeof client.verified_senders>['patch']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchVerifiedSendersIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.verified_senders(params).patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchVerifiedSendersId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.verified_senders>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.verified_senders>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.verified_senders>['patch']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.verified_senders>['patch']>[0]
          options?: Parameters<ReturnType<typeof client.verified_senders>['patch']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPatchVerifiedSendersIdMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostWhitelabelDnsEmailMutationKey() {
  return ['whitelabel', '/whitelabel/dns/email', 'POST'] as const
}

export function getPostWhitelabelDnsEmailMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.whitelabel.dns.email.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.whitelabel.dns.email.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.whitelabel.dns.email.post>[0]
      options?: Parameters<typeof client.whitelabel.dns.email.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostWhitelabelDnsEmailMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.whitelabel.dns.email.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostWhitelabelDnsEmail<
  TError = Exclude<Awaited<ReturnType<typeof client.whitelabel.dns.email.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.whitelabel.dns.email.post>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<typeof client.whitelabel.dns.email.post>[0]
          options?: Parameters<typeof client.whitelabel.dns.email.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostWhitelabelDnsEmailMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getWhitelabelDomainsQueryKey(
  options?: Parameters<typeof client.whitelabel.domains.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['whitelabel', '/whitelabel/domains', keyArgs] as const
}

export function getWhitelabelDomainsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.whitelabel.domains.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.whitelabel.domains.get>>['error'], null>,
>(options?: Parameters<typeof client.whitelabel.domains.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.whitelabel.domains.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getWhitelabelDomainsQueryKey>
  >({
    queryKey: getWhitelabelDomainsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.whitelabel.domains.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useWhitelabelDomains<
  TData = Extract<
    Awaited<ReturnType<typeof client.whitelabel.domains.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.whitelabel.domains.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.whitelabel.domains.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getWhitelabelDomainsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.whitelabel.domains.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getWhitelabelDomainsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseWhitelabelDomains<
  TData = Extract<
    Awaited<ReturnType<typeof client.whitelabel.domains.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.whitelabel.domains.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.whitelabel.domains.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getWhitelabelDomainsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.whitelabel.domains.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getWhitelabelDomainsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostWhitelabelDomainsMutationKey() {
  return ['whitelabel', '/whitelabel/domains', 'POST'] as const
}

export function getPostWhitelabelDomainsMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.whitelabel.domains.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.whitelabel.domains.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.whitelabel.domains.post>[0]
      options?: Parameters<typeof client.whitelabel.domains.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostWhitelabelDomainsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.whitelabel.domains.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostWhitelabelDomains<
  TError = Exclude<Awaited<ReturnType<typeof client.whitelabel.domains.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.whitelabel.domains.post>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<typeof client.whitelabel.domains.post>[0]
          options?: Parameters<typeof client.whitelabel.domains.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostWhitelabelDomainsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getWhitelabelDomainsDefaultQueryKey(
  options?: Parameters<typeof client.whitelabel.domains.default.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['whitelabel', '/whitelabel/domains/default', keyArgs] as const
}

export function getWhitelabelDomainsDefaultQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.whitelabel.domains.default.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.whitelabel.domains.default.get>>['error'],
    null
  >,
>(options?: Parameters<typeof client.whitelabel.domains.default.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.whitelabel.domains.default.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getWhitelabelDomainsDefaultQueryKey>
  >({
    queryKey: getWhitelabelDomainsDefaultQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.whitelabel.domains.default.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useWhitelabelDomainsDefault<
  TData = Extract<
    Awaited<ReturnType<typeof client.whitelabel.domains.default.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.whitelabel.domains.default.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.whitelabel.domains.default.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getWhitelabelDomainsDefaultQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.whitelabel.domains.default.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getWhitelabelDomainsDefaultQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseWhitelabelDomainsDefault<
  TData = Extract<
    Awaited<ReturnType<typeof client.whitelabel.domains.default.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.whitelabel.domains.default.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.whitelabel.domains.default.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getWhitelabelDomainsDefaultQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.whitelabel.domains.default.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getWhitelabelDomainsDefaultQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getWhitelabelDomainsSubuserQueryKey(
  options: Parameters<typeof client.whitelabel.domains.subuser.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['whitelabel', '/whitelabel/domains/subuser', keyArgs] as const
}

export function getWhitelabelDomainsSubuserQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.whitelabel.domains.subuser.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.whitelabel.domains.subuser.get>>['error'],
    null
  >,
>(options: Parameters<typeof client.whitelabel.domains.subuser.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.whitelabel.domains.subuser.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getWhitelabelDomainsSubuserQueryKey>
  >({
    queryKey: getWhitelabelDomainsSubuserQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.whitelabel.domains.subuser.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useWhitelabelDomainsSubuser<
  TData = Extract<
    Awaited<ReturnType<typeof client.whitelabel.domains.subuser.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.whitelabel.domains.subuser.get>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.whitelabel.domains.subuser.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getWhitelabelDomainsSubuserQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.whitelabel.domains.subuser.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getWhitelabelDomainsSubuserQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseWhitelabelDomainsSubuser<
  TData = Extract<
    Awaited<ReturnType<typeof client.whitelabel.domains.subuser.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.whitelabel.domains.subuser.get>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.whitelabel.domains.subuser.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getWhitelabelDomainsSubuserQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.whitelabel.domains.subuser.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getWhitelabelDomainsSubuserQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getDeleteWhitelabelDomainsSubuserMutationKey() {
  return ['whitelabel', '/whitelabel/domains/subuser', 'DELETE'] as const
}

export function getDeleteWhitelabelDomainsSubuserMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.whitelabel.domains.subuser.delete>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.whitelabel.domains.subuser.delete>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<typeof client.whitelabel.domains.subuser.delete>[0]
      options?: Parameters<typeof client.whitelabel.domains.subuser.delete>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteWhitelabelDomainsSubuserMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.whitelabel.domains.subuser.delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteWhitelabelDomainsSubuser<
  TError = Exclude<
    Awaited<ReturnType<typeof client.whitelabel.domains.subuser.delete>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.whitelabel.domains.subuser.delete>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<typeof client.whitelabel.domains.subuser.delete>[0]
          options?: Parameters<typeof client.whitelabel.domains.subuser.delete>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteWhitelabelDomainsSubuserMutationOptions<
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

export function getWhitelabelDomainsDomainIdQueryKey(
  params: Parameters<typeof client.whitelabel.domains>[0],
) {
  return ['whitelabel', '/whitelabel/domains/{domain_id}', params] as const
}

export function getWhitelabelDomainsDomainIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.whitelabel.domains>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.whitelabel.domains>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.whitelabel.domains>[0],
  options?: Parameters<ReturnType<typeof client.whitelabel.domains>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.whitelabel.domains>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getWhitelabelDomainsDomainIdQueryKey>
  >({
    queryKey: getWhitelabelDomainsDomainIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.whitelabel
        .domains(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useWhitelabelDomainsDomainId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.whitelabel.domains>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.whitelabel.domains>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.whitelabel.domains>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.whitelabel.domains>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getWhitelabelDomainsDomainIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.whitelabel.domains>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getWhitelabelDomainsDomainIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseWhitelabelDomainsDomainId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.whitelabel.domains>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.whitelabel.domains>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.whitelabel.domains>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.whitelabel.domains>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getWhitelabelDomainsDomainIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.whitelabel.domains>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getWhitelabelDomainsDomainIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getDeleteWhitelabelDomainsDomainIdMutationKey() {
  return ['whitelabel', '/whitelabel/domains/{domain_id}', 'DELETE'] as const
}

export function getDeleteWhitelabelDomainsDomainIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.whitelabel.domains>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.whitelabel.domains>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.whitelabel.domains>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.whitelabel.domains>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.whitelabel.domains>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteWhitelabelDomainsDomainIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.whitelabel.domains(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteWhitelabelDomainsDomainId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.whitelabel.domains>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.whitelabel.domains>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.whitelabel.domains>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.whitelabel.domains>['delete']>[0]
          options?: Parameters<ReturnType<typeof client.whitelabel.domains>['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteWhitelabelDomainsDomainIdMutationOptions<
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

export function getPatchWhitelabelDomainsDomainIdMutationKey() {
  return ['whitelabel', '/whitelabel/domains/{domain_id}', 'PATCH'] as const
}

export function getPatchWhitelabelDomainsDomainIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.whitelabel.domains>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.whitelabel.domains>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.whitelabel.domains>['patch']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.whitelabel.domains>['patch']>[0]
      options?: Parameters<ReturnType<typeof client.whitelabel.domains>['patch']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchWhitelabelDomainsDomainIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.whitelabel.domains(params).patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchWhitelabelDomainsDomainId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.whitelabel.domains>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.whitelabel.domains>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.whitelabel.domains>['patch']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.whitelabel.domains>['patch']>[0]
          options?: Parameters<ReturnType<typeof client.whitelabel.domains>['patch']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPatchWhitelabelDomainsDomainIdMutationOptions<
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

export function getPostWhitelabelDomainsDomainIdSubuserMutationKey() {
  return ['whitelabel', '/whitelabel/domains/{domain_id}/subuser', 'POST'] as const
}

export function getPostWhitelabelDomainsDomainIdSubuserMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.whitelabel.domains>['subuser']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.whitelabel.domains>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.whitelabel.domains>['subuser']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.whitelabel.domains>['subuser']['post']>[0]
      options?: Parameters<ReturnType<typeof client.whitelabel.domains>['subuser']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostWhitelabelDomainsDomainIdSubuserMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.whitelabel.domains(params).subuser.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostWhitelabelDomainsDomainIdSubuser<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.whitelabel.domains>['subuser']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.whitelabel.domains>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.whitelabel.domains>['subuser']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.whitelabel.domains>['subuser']['post']>[0]
          options?: Parameters<ReturnType<typeof client.whitelabel.domains>['subuser']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostWhitelabelDomainsDomainIdSubuserMutationOptions<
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

export function getPostWhitelabelDomainsIdIpsMutationKey() {
  return ['whitelabel', '/whitelabel/domains/{id}/ips', 'POST'] as const
}

export function getPostWhitelabelDomainsIdIpsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.whitelabel.domains>['ips']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.whitelabel.domains>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.whitelabel.domains>['ips']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.whitelabel.domains>['ips']['post']>[0]
      options?: Parameters<ReturnType<typeof client.whitelabel.domains>['ips']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostWhitelabelDomainsIdIpsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.whitelabel.domains(params).ips.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostWhitelabelDomainsIdIps<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.whitelabel.domains>['ips']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.whitelabel.domains>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.whitelabel.domains>['ips']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.whitelabel.domains>['ips']['post']>[0]
          options?: Parameters<ReturnType<typeof client.whitelabel.domains>['ips']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostWhitelabelDomainsIdIpsMutationOptions<TError, TOnMutateResult>(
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

export function getDeleteWhitelabelDomainsIdIpsIpMutationKey() {
  return ['whitelabel', '/whitelabel/domains/{id}/ips/{ip}', 'DELETE'] as const
}

export function getDeleteWhitelabelDomainsIdIpsIpMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.whitelabel.domains>['ips']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.whitelabel.domains>[0],
  params2: Parameters<ReturnType<typeof client.whitelabel.domains>['ips']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client.whitelabel.domains>['ips']>['delete']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<ReturnType<typeof client.whitelabel.domains>['ips']>['delete']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.whitelabel.domains>['ips']>['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteWhitelabelDomainsIdIpsIpMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.whitelabel
        .domains(params)
        .ips(params2)
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteWhitelabelDomainsIdIpsIp<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.whitelabel.domains>['ips']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.whitelabel.domains>[0],
  params2: Parameters<ReturnType<typeof client.whitelabel.domains>['ips']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<typeof client.whitelabel.domains>['ips']>['delete']>
          >,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<
            ReturnType<ReturnType<typeof client.whitelabel.domains>['ips']>['delete']
          >[0]
          options?: Parameters<
            ReturnType<ReturnType<typeof client.whitelabel.domains>['ips']>['delete']
          >[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteWhitelabelDomainsIdIpsIpMutationOptions<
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

export function getPostWhitelabelDomainsIdValidateMutationKey() {
  return ['whitelabel', '/whitelabel/domains/{id}/validate', 'POST'] as const
}

export function getPostWhitelabelDomainsIdValidateMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.whitelabel.domains>['validate']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.whitelabel.domains>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.whitelabel.domains>['validate']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.whitelabel.domains>['validate']['post']>[0]
      options?: Parameters<ReturnType<typeof client.whitelabel.domains>['validate']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostWhitelabelDomainsIdValidateMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.whitelabel.domains(params).validate.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostWhitelabelDomainsIdValidate<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.whitelabel.domains>['validate']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.whitelabel.domains>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.whitelabel.domains>['validate']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.whitelabel.domains>['validate']['post']>[0]
          options?: Parameters<ReturnType<typeof client.whitelabel.domains>['validate']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostWhitelabelDomainsIdValidateMutationOptions<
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

export function getWhitelabelIpsQueryKey(
  options?: Parameters<typeof client.whitelabel.ips.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['whitelabel', '/whitelabel/ips', keyArgs] as const
}

export function getWhitelabelIpsQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.whitelabel.ips.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.whitelabel.ips.get>>['error'], null>,
>(options?: Parameters<typeof client.whitelabel.ips.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.whitelabel.ips.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getWhitelabelIpsQueryKey>
  >({
    queryKey: getWhitelabelIpsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.whitelabel.ips.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useWhitelabelIps<
  TData = Extract<Awaited<ReturnType<typeof client.whitelabel.ips.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.whitelabel.ips.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.whitelabel.ips.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getWhitelabelIpsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.whitelabel.ips.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getWhitelabelIpsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseWhitelabelIps<
  TData = Extract<Awaited<ReturnType<typeof client.whitelabel.ips.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.whitelabel.ips.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.whitelabel.ips.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getWhitelabelIpsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.whitelabel.ips.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getWhitelabelIpsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostWhitelabelIpsMutationKey() {
  return ['whitelabel', '/whitelabel/ips', 'POST'] as const
}

export function getPostWhitelabelIpsMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.whitelabel.ips.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.whitelabel.ips.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.whitelabel.ips.post>[0]
      options?: Parameters<typeof client.whitelabel.ips.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostWhitelabelIpsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.whitelabel.ips.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostWhitelabelIps<
  TError = Exclude<Awaited<ReturnType<typeof client.whitelabel.ips.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.whitelabel.ips.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.whitelabel.ips.post>[0]
          options?: Parameters<typeof client.whitelabel.ips.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostWhitelabelIpsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getWhitelabelIpsIdQueryKey(params: Parameters<typeof client.whitelabel.ips>[0]) {
  return ['whitelabel', '/whitelabel/ips/{id}', params] as const
}

export function getWhitelabelIpsIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.whitelabel.ips>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.whitelabel.ips>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.whitelabel.ips>[0],
  options?: Parameters<ReturnType<typeof client.whitelabel.ips>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.whitelabel.ips>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getWhitelabelIpsIdQueryKey>
  >({
    queryKey: getWhitelabelIpsIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.whitelabel
        .ips(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useWhitelabelIpsId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.whitelabel.ips>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.whitelabel.ips>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.whitelabel.ips>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.whitelabel.ips>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getWhitelabelIpsIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.whitelabel.ips>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getWhitelabelIpsIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseWhitelabelIpsId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.whitelabel.ips>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.whitelabel.ips>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.whitelabel.ips>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.whitelabel.ips>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getWhitelabelIpsIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.whitelabel.ips>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getWhitelabelIpsIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getDeleteWhitelabelIpsIdMutationKey() {
  return ['whitelabel', '/whitelabel/ips/{id}', 'DELETE'] as const
}

export function getDeleteWhitelabelIpsIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.whitelabel.ips>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.whitelabel.ips>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.whitelabel.ips>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.whitelabel.ips>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.whitelabel.ips>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteWhitelabelIpsIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.whitelabel.ips(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteWhitelabelIpsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.whitelabel.ips>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.whitelabel.ips>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.whitelabel.ips>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.whitelabel.ips>['delete']>[0]
          options?: Parameters<ReturnType<typeof client.whitelabel.ips>['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteWhitelabelIpsIdMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostWhitelabelIpsIdValidateMutationKey() {
  return ['whitelabel', '/whitelabel/ips/{id}/validate', 'POST'] as const
}

export function getPostWhitelabelIpsIdValidateMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.whitelabel.ips>['validate']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.whitelabel.ips>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.whitelabel.ips>['validate']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.whitelabel.ips>['validate']['post']>[0]
      options?: Parameters<ReturnType<typeof client.whitelabel.ips>['validate']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostWhitelabelIpsIdValidateMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.whitelabel.ips(params).validate.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostWhitelabelIpsIdValidate<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.whitelabel.ips>['validate']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.whitelabel.ips>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.whitelabel.ips>['validate']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.whitelabel.ips>['validate']['post']>[0]
          options?: Parameters<ReturnType<typeof client.whitelabel.ips>['validate']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostWhitelabelIpsIdValidateMutationOptions<TError, TOnMutateResult>(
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

export function getWhitelabelLinksQueryKey(
  options?: Parameters<typeof client.whitelabel.links.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['whitelabel', '/whitelabel/links', keyArgs] as const
}

export function getWhitelabelLinksQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.whitelabel.links.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.whitelabel.links.get>>['error'], null>,
>(options?: Parameters<typeof client.whitelabel.links.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.whitelabel.links.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getWhitelabelLinksQueryKey>
  >({
    queryKey: getWhitelabelLinksQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.whitelabel.links.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useWhitelabelLinks<
  TData = Extract<Awaited<ReturnType<typeof client.whitelabel.links.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.whitelabel.links.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.whitelabel.links.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getWhitelabelLinksQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.whitelabel.links.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getWhitelabelLinksQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseWhitelabelLinks<
  TData = Extract<Awaited<ReturnType<typeof client.whitelabel.links.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.whitelabel.links.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.whitelabel.links.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getWhitelabelLinksQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.whitelabel.links.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getWhitelabelLinksQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostWhitelabelLinksMutationKey() {
  return ['whitelabel', '/whitelabel/links', 'POST'] as const
}

export function getPostWhitelabelLinksMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.whitelabel.links.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.whitelabel.links.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.whitelabel.links.post>[0]
      options?: Parameters<typeof client.whitelabel.links.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostWhitelabelLinksMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.whitelabel.links.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostWhitelabelLinks<
  TError = Exclude<Awaited<ReturnType<typeof client.whitelabel.links.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.whitelabel.links.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.whitelabel.links.post>[0]
          options?: Parameters<typeof client.whitelabel.links.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostWhitelabelLinksMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getWhitelabelLinksDefaultQueryKey(
  options?: Parameters<typeof client.whitelabel.links.default.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['whitelabel', '/whitelabel/links/default', keyArgs] as const
}

export function getWhitelabelLinksDefaultQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.whitelabel.links.default.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.whitelabel.links.default.get>>['error'], null>,
>(options?: Parameters<typeof client.whitelabel.links.default.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.whitelabel.links.default.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getWhitelabelLinksDefaultQueryKey>
  >({
    queryKey: getWhitelabelLinksDefaultQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.whitelabel.links.default.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useWhitelabelLinksDefault<
  TData = Extract<
    Awaited<ReturnType<typeof client.whitelabel.links.default.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.whitelabel.links.default.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.whitelabel.links.default.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getWhitelabelLinksDefaultQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.whitelabel.links.default.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getWhitelabelLinksDefaultQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseWhitelabelLinksDefault<
  TData = Extract<
    Awaited<ReturnType<typeof client.whitelabel.links.default.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.whitelabel.links.default.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.whitelabel.links.default.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getWhitelabelLinksDefaultQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.whitelabel.links.default.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getWhitelabelLinksDefaultQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getWhitelabelLinksSubuserQueryKey(
  options: Parameters<typeof client.whitelabel.links.subuser.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['whitelabel', '/whitelabel/links/subuser', keyArgs] as const
}

export function getWhitelabelLinksSubuserQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.whitelabel.links.subuser.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.whitelabel.links.subuser.get>>['error'], null>,
>(options: Parameters<typeof client.whitelabel.links.subuser.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.whitelabel.links.subuser.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getWhitelabelLinksSubuserQueryKey>
  >({
    queryKey: getWhitelabelLinksSubuserQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.whitelabel.links.subuser.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useWhitelabelLinksSubuser<
  TData = Extract<
    Awaited<ReturnType<typeof client.whitelabel.links.subuser.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.whitelabel.links.subuser.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.whitelabel.links.subuser.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getWhitelabelLinksSubuserQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.whitelabel.links.subuser.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getWhitelabelLinksSubuserQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseWhitelabelLinksSubuser<
  TData = Extract<
    Awaited<ReturnType<typeof client.whitelabel.links.subuser.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.whitelabel.links.subuser.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.whitelabel.links.subuser.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getWhitelabelLinksSubuserQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.whitelabel.links.subuser.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getWhitelabelLinksSubuserQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getDeleteWhitelabelLinksSubuserMutationKey() {
  return ['whitelabel', '/whitelabel/links/subuser', 'DELETE'] as const
}

export function getDeleteWhitelabelLinksSubuserMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.whitelabel.links.subuser.delete>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.whitelabel.links.subuser.delete>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<typeof client.whitelabel.links.subuser.delete>[0]
      options: Parameters<typeof client.whitelabel.links.subuser.delete>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteWhitelabelLinksSubuserMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.whitelabel.links.subuser.delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteWhitelabelLinksSubuser<
  TError = Exclude<
    Awaited<ReturnType<typeof client.whitelabel.links.subuser.delete>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.whitelabel.links.subuser.delete>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<typeof client.whitelabel.links.subuser.delete>[0]
          options: Parameters<typeof client.whitelabel.links.subuser.delete>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteWhitelabelLinksSubuserMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getWhitelabelLinksIdQueryKey(
  params: Parameters<typeof client.whitelabel.links>[0],
) {
  return ['whitelabel', '/whitelabel/links/{id}', params] as const
}

export function getWhitelabelLinksIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.whitelabel.links>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.whitelabel.links>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.whitelabel.links>[0],
  options?: Parameters<ReturnType<typeof client.whitelabel.links>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.whitelabel.links>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getWhitelabelLinksIdQueryKey>
  >({
    queryKey: getWhitelabelLinksIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.whitelabel
        .links(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useWhitelabelLinksId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.whitelabel.links>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.whitelabel.links>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.whitelabel.links>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.whitelabel.links>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getWhitelabelLinksIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.whitelabel.links>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getWhitelabelLinksIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseWhitelabelLinksId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.whitelabel.links>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.whitelabel.links>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.whitelabel.links>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.whitelabel.links>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getWhitelabelLinksIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.whitelabel.links>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getWhitelabelLinksIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getDeleteWhitelabelLinksIdMutationKey() {
  return ['whitelabel', '/whitelabel/links/{id}', 'DELETE'] as const
}

export function getDeleteWhitelabelLinksIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.whitelabel.links>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.whitelabel.links>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.whitelabel.links>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.whitelabel.links>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.whitelabel.links>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteWhitelabelLinksIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.whitelabel.links(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteWhitelabelLinksId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.whitelabel.links>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.whitelabel.links>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.whitelabel.links>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.whitelabel.links>['delete']>[0]
          options?: Parameters<ReturnType<typeof client.whitelabel.links>['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteWhitelabelLinksIdMutationOptions<TError, TOnMutateResult>(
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

export function getPatchWhitelabelLinksIdMutationKey() {
  return ['whitelabel', '/whitelabel/links/{id}', 'PATCH'] as const
}

export function getPatchWhitelabelLinksIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.whitelabel.links>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.whitelabel.links>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.whitelabel.links>['patch']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.whitelabel.links>['patch']>[0]
      options?: Parameters<ReturnType<typeof client.whitelabel.links>['patch']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchWhitelabelLinksIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.whitelabel.links(params).patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchWhitelabelLinksId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.whitelabel.links>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.whitelabel.links>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.whitelabel.links>['patch']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.whitelabel.links>['patch']>[0]
          options?: Parameters<ReturnType<typeof client.whitelabel.links>['patch']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPatchWhitelabelLinksIdMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostWhitelabelLinksIdValidateMutationKey() {
  return ['whitelabel', '/whitelabel/links/{id}/validate', 'POST'] as const
}

export function getPostWhitelabelLinksIdValidateMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.whitelabel.links>['validate']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.whitelabel.links>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.whitelabel.links>['validate']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.whitelabel.links>['validate']['post']>[0]
      options?: Parameters<ReturnType<typeof client.whitelabel.links>['validate']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostWhitelabelLinksIdValidateMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.whitelabel.links(params).validate.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostWhitelabelLinksIdValidate<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.whitelabel.links>['validate']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.whitelabel.links>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.whitelabel.links>['validate']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.whitelabel.links>['validate']['post']>[0]
          options?: Parameters<ReturnType<typeof client.whitelabel.links>['validate']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostWhitelabelLinksIdValidateMutationOptions<TError, TOnMutateResult>(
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

export function getPostWhitelabelLinksLinkIdSubuserMutationKey() {
  return ['whitelabel', '/whitelabel/links/{link_id}/subuser', 'POST'] as const
}

export function getPostWhitelabelLinksLinkIdSubuserMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.whitelabel.links>['subuser']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.whitelabel.links>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.whitelabel.links>['subuser']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.whitelabel.links>['subuser']['post']>[0]
      options?: Parameters<ReturnType<typeof client.whitelabel.links>['subuser']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostWhitelabelLinksLinkIdSubuserMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.whitelabel.links(params).subuser.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostWhitelabelLinksLinkIdSubuser<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.whitelabel.links>['subuser']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.whitelabel.links>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.whitelabel.links>['subuser']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.whitelabel.links>['subuser']['post']>[0]
          options?: Parameters<ReturnType<typeof client.whitelabel.links>['subuser']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostWhitelabelLinksLinkIdSubuserMutationOptions<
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
