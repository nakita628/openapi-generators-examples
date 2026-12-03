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

export function getAccountRolesKey() {
  return ['account_roles'] as const
}

export function getAccountsKey() {
  return ['accounts'] as const
}

export function getAddonsKey() {
  return ['addons'] as const
}

export function getAuthenticateKey() {
  return ['authenticate'] as const
}

export function getBillingKey() {
  return ['billing'] as const
}

export function getClientRolesKey() {
  return ['client_roles'] as const
}

export function getClientsKey() {
  return ['clients'] as const
}

export function getConfigurationsKey() {
  return ['configurations'] as const
}

export function getContactAddressExportsKey() {
  return ['contact_address_exports'] as const
}

export function getContactAddressImportKey() {
  return ['contact_address_import'] as const
}

export function getContactAddressesKey() {
  return ['contact_addresses'] as const
}

export function getDevicesKey() {
  return ['devices'] as const
}

export function getDocsKey() {
  return ['docs'] as const
}

export function getDocumentsKey() {
  return ['documents'] as const
}

export function getEmailsKey() {
  return ['emails'] as const
}

export function getExportsKey() {
  return ['exports'] as const
}

export function getFileUploadsKey() {
  return ['file_uploads'] as const
}

export function getFormrulesKey() {
  return ['formrules'] as const
}

export function getIntegrationsKey() {
  return ['integrations'] as const
}

export function getMetafieldsKey() {
  return ['metafields'] as const
}

export function getNotificationTemplatesKey() {
  return ['notification_templates'] as const
}

export function getNotificationsKey() {
  return ['notifications'] as const
}

export function getOrdersKey() {
  return ['orders'] as const
}

export function getPasswordChangeKey() {
  return ['password_change'] as const
}

export function getPasswordResetKey() {
  return ['password_reset'] as const
}

export function getPasswordResetConfirmKey() {
  return ['password_reset_confirm'] as const
}

export function getPushNotificationsKey() {
  return ['push_notifications'] as const
}

export function getRecurrencesKey() {
  return ['recurrences'] as const
}

export function getRegisterKey() {
  return ['register'] as const
}

export function getReportsKey() {
  return ['reports'] as const
}

export function getReviewsKey() {
  return ['reviews'] as const
}

export function getRouteOptimizationsKey() {
  return ['route_optimizations'] as const
}

export function getRoutesKey() {
  return ['routes'] as const
}

export function getScenesKey() {
  return ['scenes'] as const
}

export function getSignaturesKey() {
  return ['signatures'] as const
}

export function getSmsKey() {
  return ['sms'] as const
}

export function getTaskAddressFeaturesKey() {
  return ['task_address_features'] as const
}

export function getTaskCommandsKey() {
  return ['task_commands'] as const
}

export function getTaskEventTracksKey() {
  return ['task_event_tracks'] as const
}

export function getTaskEventsKey() {
  return ['task_events'] as const
}

export function getTaskExportsKey() {
  return ['task_exports'] as const
}

export function getTaskFormsKey() {
  return ['task_forms'] as const
}

export function getTaskImportKey() {
  return ['task_import'] as const
}

export function getTaskImportMappingKey() {
  return ['task_import_mapping'] as const
}

export function getTaskMetadatasKey() {
  return ['task_metadatas'] as const
}

export function getTasksKey() {
  return ['tasks'] as const
}

export function getTimeLocationFeaturesKey() {
  return ['time_location_features'] as const
}

export function getTimeLocationsKey() {
  return ['time_locations'] as const
}

export function getTrackersKey() {
  return ['trackers'] as const
}

export function getUsersKey() {
  return ['users'] as const
}

export function getUsersOnDutyLogKey() {
  return ['users_on_duty_log'] as const
}

export function getWebhooksKey() {
  return ['webhooks'] as const
}

export function getWorkerFeaturesKey() {
  return ['worker_features'] as const
}

export function getWorkerTracksKey() {
  return ['worker_tracks'] as const
}

export function getWorkingStateKey() {
  return ['working_state'] as const
}

export function getAccountRolesIndexQueryKey(
  options?: Parameters<typeof client.account_roles.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['account_roles', '/account_roles/', keyArgs] as const
}

export function getAccountRolesIndexQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.account_roles.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.account_roles.get>>['error'], null>,
>(options?: Parameters<typeof client.account_roles.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.account_roles.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getAccountRolesIndexQueryKey>
  >({
    queryKey: getAccountRolesIndexQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.account_roles.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useAccountRolesIndex<
  TData = Extract<Awaited<ReturnType<typeof client.account_roles.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.account_roles.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.account_roles.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getAccountRolesIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.account_roles.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getAccountRolesIndexQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseAccountRolesIndex<
  TData = Extract<Awaited<ReturnType<typeof client.account_roles.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.account_roles.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.account_roles.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getAccountRolesIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.account_roles.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getAccountRolesIndexQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostAccountRolesIndexMutationKey() {
  return ['account_roles', '/account_roles/', 'POST'] as const
}

export function getPostAccountRolesIndexMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.account_roles.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.account_roles.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.account_roles.post>[0]
      options?: Parameters<typeof client.account_roles.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAccountRolesIndexMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.account_roles.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostAccountRolesIndex<
  TError = Exclude<Awaited<ReturnType<typeof client.account_roles.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.account_roles.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.account_roles.post>[0]
          options?: Parameters<typeof client.account_roles.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostAccountRolesIndexMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getAccountRolesIdIndexQueryKey(
  params: Parameters<typeof client.account_roles>[0],
  options?: Parameters<ReturnType<typeof client.account_roles>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['account_roles', '/account_roles/{id}/', params, keyArgs] as const
}

export function getAccountRolesIdIndexQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.account_roles>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.account_roles>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.account_roles>[0],
  options?: Parameters<ReturnType<typeof client.account_roles>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.account_roles>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getAccountRolesIdIndexQueryKey>
  >({
    queryKey: getAccountRolesIdIndexQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .account_roles(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useAccountRolesIdIndex<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.account_roles>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.account_roles>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.account_roles>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.account_roles>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAccountRolesIdIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.account_roles>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getAccountRolesIdIndexQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseAccountRolesIdIndex<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.account_roles>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.account_roles>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.account_roles>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.account_roles>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAccountRolesIdIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.account_roles>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getAccountRolesIdIndexQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPutAccountRolesIdIndexMutationKey() {
  return ['account_roles', '/account_roles/{id}/', 'PUT'] as const
}

export function getPutAccountRolesIdIndexMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.account_roles>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.account_roles>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.account_roles>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.account_roles>['put']>[0]
      options?: Parameters<ReturnType<typeof client.account_roles>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutAccountRolesIdIndexMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.account_roles(params).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutAccountRolesIdIndex<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.account_roles>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.account_roles>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.account_roles>['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.account_roles>['put']>[0]
          options?: Parameters<ReturnType<typeof client.account_roles>['put']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutAccountRolesIdIndexMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDeleteAccountRolesIdIndexMutationKey() {
  return ['account_roles', '/account_roles/{id}/', 'DELETE'] as const
}

export function getDeleteAccountRolesIdIndexMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.account_roles>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.account_roles>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.account_roles>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.account_roles>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.account_roles>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteAccountRolesIdIndexMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.account_roles(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteAccountRolesIdIndex<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.account_roles>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.account_roles>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.account_roles>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.account_roles>['delete']>[0]
          options?: Parameters<ReturnType<typeof client.account_roles>['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteAccountRolesIdIndexMutationOptions<TError, TOnMutateResult>(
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

export function getPatchAccountRolesIdIndexMutationKey() {
  return ['account_roles', '/account_roles/{id}/', 'PATCH'] as const
}

export function getPatchAccountRolesIdIndexMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.account_roles>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.account_roles>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.account_roles>['patch']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.account_roles>['patch']>[0]
      options?: Parameters<ReturnType<typeof client.account_roles>['patch']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchAccountRolesIdIndexMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.account_roles(params).patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchAccountRolesIdIndex<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.account_roles>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.account_roles>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.account_roles>['patch']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.account_roles>['patch']>[0]
          options?: Parameters<ReturnType<typeof client.account_roles>['patch']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPatchAccountRolesIdIndexMutationOptions<TError, TOnMutateResult>(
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

export function getPostAccountRolesIdActivateIndexMutationKey() {
  return ['account_roles', '/account_roles/{id}/activate/', 'POST'] as const
}

export function getPostAccountRolesIdActivateIndexMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.account_roles>['activate']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.account_roles>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.account_roles>['activate']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.account_roles>['activate']['post']>[0]
      options?: Parameters<ReturnType<typeof client.account_roles>['activate']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAccountRolesIdActivateIndexMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.account_roles(params).activate.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostAccountRolesIdActivateIndex<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.account_roles>['activate']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.account_roles>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.account_roles>['activate']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.account_roles>['activate']['post']>[0]
          options?: Parameters<ReturnType<typeof client.account_roles>['activate']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostAccountRolesIdActivateIndexMutationOptions<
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

export function getPostAccountRolesIdNotifyIndexMutationKey() {
  return ['account_roles', '/account_roles/{id}/notify/', 'POST'] as const
}

export function getPostAccountRolesIdNotifyIndexMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.account_roles>['notify']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.account_roles>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.account_roles>['notify']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.account_roles>['notify']['post']>[0]
      options?: Parameters<ReturnType<typeof client.account_roles>['notify']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAccountRolesIdNotifyIndexMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.account_roles(params).notify.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostAccountRolesIdNotifyIndex<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.account_roles>['notify']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.account_roles>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.account_roles>['notify']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.account_roles>['notify']['post']>[0]
          options?: Parameters<ReturnType<typeof client.account_roles>['notify']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostAccountRolesIdNotifyIndexMutationOptions<TError, TOnMutateResult>(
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

export function getAccountRolesIdTokenIndexQueryKey(
  params: Parameters<typeof client.account_roles>[0],
  options?: Parameters<ReturnType<typeof client.account_roles>['token']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['account_roles', '/account_roles/{id}/token/', params, keyArgs] as const
}

export function getAccountRolesIdTokenIndexQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.account_roles>['token']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.account_roles>['token']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.account_roles>[0],
  options?: Parameters<ReturnType<typeof client.account_roles>['token']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.account_roles>['token']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getAccountRolesIdTokenIndexQueryKey>
  >({
    queryKey: getAccountRolesIdTokenIndexQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .account_roles(params)
        .token.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useAccountRolesIdTokenIndex<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.account_roles>['token']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.account_roles>['token']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.account_roles>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.account_roles>['token']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAccountRolesIdTokenIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.account_roles>['token']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getAccountRolesIdTokenIndexQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseAccountRolesIdTokenIndex<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.account_roles>['token']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.account_roles>['token']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.account_roles>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.account_roles>['token']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAccountRolesIdTokenIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.account_roles>['token']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getAccountRolesIdTokenIndexQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getAccountsIndexQueryKey(options?: Parameters<typeof client.accounts.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['accounts', '/accounts/', keyArgs] as const
}

export function getAccountsIndexQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.accounts.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.accounts.get>>['error'], null>,
>(options?: Parameters<typeof client.accounts.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.accounts.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getAccountsIndexQueryKey>
  >({
    queryKey: getAccountsIndexQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.accounts.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useAccountsIndex<
  TData = Extract<Awaited<ReturnType<typeof client.accounts.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.accounts.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.accounts.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getAccountsIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.accounts.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getAccountsIndexQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseAccountsIndex<
  TData = Extract<Awaited<ReturnType<typeof client.accounts.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.accounts.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.accounts.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getAccountsIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.accounts.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getAccountsIndexQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getAccountsIdIndexQueryKey(
  params: Parameters<typeof client.accounts>[0],
  options?: Parameters<ReturnType<typeof client.accounts>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['accounts', '/accounts/{id}/', params, keyArgs] as const
}

export function getAccountsIdIndexQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.accounts>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.accounts>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.accounts>[0],
  options?: Parameters<ReturnType<typeof client.accounts>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.accounts>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getAccountsIdIndexQueryKey>
  >({
    queryKey: getAccountsIdIndexQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .accounts(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useAccountsIdIndex<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.accounts>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.accounts>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.accounts>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.accounts>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAccountsIdIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.accounts>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getAccountsIdIndexQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseAccountsIdIndex<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.accounts>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.accounts>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.accounts>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.accounts>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAccountsIdIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.accounts>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getAccountsIdIndexQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPutAccountsIdIndexMutationKey() {
  return ['accounts', '/accounts/{id}/', 'PUT'] as const
}

export function getPutAccountsIdIndexMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.accounts>['put']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.accounts>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.accounts>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.accounts>['put']>[0]
      options?: Parameters<ReturnType<typeof client.accounts>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutAccountsIdIndexMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.accounts(params).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutAccountsIdIndex<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.accounts>['put']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.accounts>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.accounts>['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.accounts>['put']>[0]
          options?: Parameters<ReturnType<typeof client.accounts>['put']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutAccountsIdIndexMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPatchAccountsIdIndexMutationKey() {
  return ['accounts', '/accounts/{id}/', 'PATCH'] as const
}

export function getPatchAccountsIdIndexMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.accounts>['patch']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.accounts>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.accounts>['patch']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.accounts>['patch']>[0]
      options?: Parameters<ReturnType<typeof client.accounts>['patch']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchAccountsIdIndexMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.accounts(params).patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchAccountsIdIndex<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.accounts>['patch']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.accounts>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.accounts>['patch']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.accounts>['patch']>[0]
          options?: Parameters<ReturnType<typeof client.accounts>['patch']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPatchAccountsIdIndexMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getAccountsIdBraintreeCustomerIndexQueryKey(
  params: Parameters<typeof client.accounts>[0],
  options?: Parameters<ReturnType<typeof client.accounts>['braintree_customer']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['accounts', '/accounts/{id}/braintree_customer/', params, keyArgs] as const
}

export function getAccountsIdBraintreeCustomerIndexQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.accounts>['braintree_customer']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.accounts>['braintree_customer']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.accounts>[0],
  options?: Parameters<ReturnType<typeof client.accounts>['braintree_customer']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.accounts>['braintree_customer']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getAccountsIdBraintreeCustomerIndexQueryKey>
  >({
    queryKey: getAccountsIdBraintreeCustomerIndexQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .accounts(params)
        .braintree_customer.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useAccountsIdBraintreeCustomerIndex<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.accounts>['braintree_customer']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.accounts>['braintree_customer']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.accounts>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.accounts>['braintree_customer']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAccountsIdBraintreeCustomerIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.accounts>['braintree_customer']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getAccountsIdBraintreeCustomerIndexQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseAccountsIdBraintreeCustomerIndex<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.accounts>['braintree_customer']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.accounts>['braintree_customer']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.accounts>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.accounts>['braintree_customer']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAccountsIdBraintreeCustomerIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.accounts>['braintree_customer']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getAccountsIdBraintreeCustomerIndexQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostAccountsIdChangeOwnerIndexMutationKey() {
  return ['accounts', '/accounts/{id}/change_owner/', 'POST'] as const
}

export function getPostAccountsIdChangeOwnerIndexMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.accounts>['change_owner']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.accounts>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.accounts>['change_owner']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.accounts>['change_owner']['post']>[0]
      options?: Parameters<ReturnType<typeof client.accounts>['change_owner']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAccountsIdChangeOwnerIndexMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.accounts(params).change_owner.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostAccountsIdChangeOwnerIndex<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.accounts>['change_owner']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.accounts>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.accounts>['change_owner']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.accounts>['change_owner']['post']>[0]
          options?: Parameters<ReturnType<typeof client.accounts>['change_owner']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostAccountsIdChangeOwnerIndexMutationOptions<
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

export function getAccountsIdManagersIndexQueryKey(
  params: Parameters<typeof client.accounts>[0],
  options?: Parameters<ReturnType<typeof client.accounts>['managers']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['accounts', '/accounts/{id}/managers/', params, keyArgs] as const
}

export function getAccountsIdManagersIndexQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.accounts>['managers']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.accounts>['managers']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.accounts>[0],
  options?: Parameters<ReturnType<typeof client.accounts>['managers']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.accounts>['managers']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getAccountsIdManagersIndexQueryKey>
  >({
    queryKey: getAccountsIdManagersIndexQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .accounts(params)
        .managers.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useAccountsIdManagersIndex<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.accounts>['managers']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.accounts>['managers']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.accounts>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.accounts>['managers']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAccountsIdManagersIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.accounts>['managers']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getAccountsIdManagersIndexQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseAccountsIdManagersIndex<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.accounts>['managers']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.accounts>['managers']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.accounts>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.accounts>['managers']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAccountsIdManagersIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.accounts>['managers']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getAccountsIdManagersIndexQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostAccountsIdManagersIndexMutationKey() {
  return ['accounts', '/accounts/{id}/managers/', 'POST'] as const
}

export function getPostAccountsIdManagersIndexMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.accounts>['managers']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.accounts>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.accounts>['managers']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.accounts>['managers']['post']>[0]
      options?: Parameters<ReturnType<typeof client.accounts>['managers']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAccountsIdManagersIndexMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.accounts(params).managers.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostAccountsIdManagersIndex<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.accounts>['managers']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.accounts>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.accounts>['managers']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.accounts>['managers']['post']>[0]
          options?: Parameters<ReturnType<typeof client.accounts>['managers']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostAccountsIdManagersIndexMutationOptions<TError, TOnMutateResult>(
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

export function getDeleteAccountsIdManagersIndexMutationKey() {
  return ['accounts', '/accounts/{id}/managers/', 'DELETE'] as const
}

export function getDeleteAccountsIdManagersIndexMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.accounts>['managers']['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.accounts>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.accounts>['managers']['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.accounts>['managers']['delete']>[0]
      options?: Parameters<ReturnType<typeof client.accounts>['managers']['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteAccountsIdManagersIndexMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.accounts(params).managers.delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteAccountsIdManagersIndex<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.accounts>['managers']['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.accounts>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.accounts>['managers']['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.accounts>['managers']['delete']>[0]
          options?: Parameters<ReturnType<typeof client.accounts>['managers']['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteAccountsIdManagersIndexMutationOptions<TError, TOnMutateResult>(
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

export function getPutAccountsIdStripeAttachPaymentMethodIndexMutationKey() {
  return ['accounts', '/accounts/{id}/stripe_attach_payment_method/', 'PUT'] as const
}

export function getPutAccountsIdStripeAttachPaymentMethodIndexMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.accounts>['stripe_attach_payment_method']['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.accounts>[0]) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<typeof client.accounts>['stripe_attach_payment_method']['put']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.accounts>['stripe_attach_payment_method']['put']>[0]
      options?: Parameters<
        ReturnType<typeof client.accounts>['stripe_attach_payment_method']['put']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutAccountsIdStripeAttachPaymentMethodIndexMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .accounts(params)
        .stripe_attach_payment_method.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutAccountsIdStripeAttachPaymentMethodIndex<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.accounts>['stripe_attach_payment_method']['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.accounts>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<typeof client.accounts>['stripe_attach_payment_method']['put']>
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<typeof client.accounts>['stripe_attach_payment_method']['put']
          >[0]
          options?: Parameters<
            ReturnType<typeof client.accounts>['stripe_attach_payment_method']['put']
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
  const mutationDefaults = getPutAccountsIdStripeAttachPaymentMethodIndexMutationOptions<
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

export function getPutAccountsIdStripeCreateSetupIntentIndexMutationKey() {
  return ['accounts', '/accounts/{id}/stripe_create_setup_intent/', 'PUT'] as const
}

export function getPutAccountsIdStripeCreateSetupIntentIndexMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.accounts>['stripe_create_setup_intent']['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.accounts>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.accounts>['stripe_create_setup_intent']['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.accounts>['stripe_create_setup_intent']['put']>[0]
      options?: Parameters<
        ReturnType<typeof client.accounts>['stripe_create_setup_intent']['put']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutAccountsIdStripeCreateSetupIntentIndexMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .accounts(params)
        .stripe_create_setup_intent.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutAccountsIdStripeCreateSetupIntentIndex<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.accounts>['stripe_create_setup_intent']['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.accounts>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<typeof client.accounts>['stripe_create_setup_intent']['put']>
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<typeof client.accounts>['stripe_create_setup_intent']['put']
          >[0]
          options?: Parameters<
            ReturnType<typeof client.accounts>['stripe_create_setup_intent']['put']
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
  const mutationDefaults = getPutAccountsIdStripeCreateSetupIntentIndexMutationOptions<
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

export function getPostAccountsIdStripeCreateSetupIntentIndexMutationKey() {
  return ['accounts', '/accounts/{id}/stripe_create_setup_intent/', 'POST'] as const
}

export function getPostAccountsIdStripeCreateSetupIntentIndexMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.accounts>['stripe_create_setup_intent']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.accounts>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.accounts>['stripe_create_setup_intent']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.accounts>['stripe_create_setup_intent']['post']>[0]
      options?: Parameters<
        ReturnType<typeof client.accounts>['stripe_create_setup_intent']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAccountsIdStripeCreateSetupIntentIndexMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .accounts(params)
        .stripe_create_setup_intent.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostAccountsIdStripeCreateSetupIntentIndex<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.accounts>['stripe_create_setup_intent']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.accounts>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<typeof client.accounts>['stripe_create_setup_intent']['post']>
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<typeof client.accounts>['stripe_create_setup_intent']['post']
          >[0]
          options?: Parameters<
            ReturnType<typeof client.accounts>['stripe_create_setup_intent']['post']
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
  const mutationDefaults = getPostAccountsIdStripeCreateSetupIntentIndexMutationOptions<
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

export function getPutAccountsIdStripeDetachPaymentMethodIndexMutationKey() {
  return ['accounts', '/accounts/{id}/stripe_detach_payment_method/', 'PUT'] as const
}

export function getPutAccountsIdStripeDetachPaymentMethodIndexMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.accounts>['stripe_detach_payment_method']['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.accounts>[0]) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<typeof client.accounts>['stripe_detach_payment_method']['put']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.accounts>['stripe_detach_payment_method']['put']>[0]
      options?: Parameters<
        ReturnType<typeof client.accounts>['stripe_detach_payment_method']['put']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutAccountsIdStripeDetachPaymentMethodIndexMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .accounts(params)
        .stripe_detach_payment_method.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutAccountsIdStripeDetachPaymentMethodIndex<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.accounts>['stripe_detach_payment_method']['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.accounts>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<typeof client.accounts>['stripe_detach_payment_method']['put']>
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<typeof client.accounts>['stripe_detach_payment_method']['put']
          >[0]
          options?: Parameters<
            ReturnType<typeof client.accounts>['stripe_detach_payment_method']['put']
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
  const mutationDefaults = getPutAccountsIdStripeDetachPaymentMethodIndexMutationOptions<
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

export function getAccountsIdStripeGetPaymentMethodIndexQueryKey(
  params: Parameters<typeof client.accounts>[0],
  options?: Parameters<ReturnType<typeof client.accounts>['stripe_get_payment_method']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['accounts', '/accounts/{id}/stripe_get_payment_method/', params, keyArgs] as const
}

export function getAccountsIdStripeGetPaymentMethodIndexQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.accounts>['stripe_get_payment_method']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.accounts>['stripe_get_payment_method']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.accounts>[0],
  options?: Parameters<ReturnType<typeof client.accounts>['stripe_get_payment_method']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.accounts>['stripe_get_payment_method']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getAccountsIdStripeGetPaymentMethodIndexQueryKey>
  >({
    queryKey: getAccountsIdStripeGetPaymentMethodIndexQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .accounts(params)
        .stripe_get_payment_method.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useAccountsIdStripeGetPaymentMethodIndex<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.accounts>['stripe_get_payment_method']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.accounts>['stripe_get_payment_method']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.accounts>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<typeof client.accounts>['stripe_get_payment_method']['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAccountsIdStripeGetPaymentMethodIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.accounts>['stripe_get_payment_method']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getAccountsIdStripeGetPaymentMethodIndexQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseAccountsIdStripeGetPaymentMethodIndex<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.accounts>['stripe_get_payment_method']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.accounts>['stripe_get_payment_method']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.accounts>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<typeof client.accounts>['stripe_get_payment_method']['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAccountsIdStripeGetPaymentMethodIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.accounts>['stripe_get_payment_method']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getAccountsIdStripeGetPaymentMethodIndexQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getAccountsIdStripeGetSetupAttemptIndexQueryKey(
  params: Parameters<typeof client.accounts>[0],
  options?: Parameters<ReturnType<typeof client.accounts>['stripe_get_setup_attempt']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['accounts', '/accounts/{id}/stripe_get_setup_attempt/', params, keyArgs] as const
}

export function getAccountsIdStripeGetSetupAttemptIndexQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.accounts>['stripe_get_setup_attempt']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.accounts>['stripe_get_setup_attempt']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.accounts>[0],
  options?: Parameters<ReturnType<typeof client.accounts>['stripe_get_setup_attempt']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.accounts>['stripe_get_setup_attempt']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getAccountsIdStripeGetSetupAttemptIndexQueryKey>
  >({
    queryKey: getAccountsIdStripeGetSetupAttemptIndexQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .accounts(params)
        .stripe_get_setup_attempt.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useAccountsIdStripeGetSetupAttemptIndex<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.accounts>['stripe_get_setup_attempt']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.accounts>['stripe_get_setup_attempt']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.accounts>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<typeof client.accounts>['stripe_get_setup_attempt']['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAccountsIdStripeGetSetupAttemptIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.accounts>['stripe_get_setup_attempt']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getAccountsIdStripeGetSetupAttemptIndexQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseAccountsIdStripeGetSetupAttemptIndex<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.accounts>['stripe_get_setup_attempt']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.accounts>['stripe_get_setup_attempt']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.accounts>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<typeof client.accounts>['stripe_get_setup_attempt']['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAccountsIdStripeGetSetupAttemptIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.accounts>['stripe_get_setup_attempt']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getAccountsIdStripeGetSetupAttemptIndexQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getAccountsIdStripeGetSetupIntentIndexQueryKey(
  params: Parameters<typeof client.accounts>[0],
  options?: Parameters<ReturnType<typeof client.accounts>['stripe_get_setup_intent']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['accounts', '/accounts/{id}/stripe_get_setup_intent/', params, keyArgs] as const
}

export function getAccountsIdStripeGetSetupIntentIndexQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.accounts>['stripe_get_setup_intent']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.accounts>['stripe_get_setup_intent']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.accounts>[0],
  options?: Parameters<ReturnType<typeof client.accounts>['stripe_get_setup_intent']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.accounts>['stripe_get_setup_intent']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getAccountsIdStripeGetSetupIntentIndexQueryKey>
  >({
    queryKey: getAccountsIdStripeGetSetupIntentIndexQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .accounts(params)
        .stripe_get_setup_intent.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useAccountsIdStripeGetSetupIntentIndex<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.accounts>['stripe_get_setup_intent']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.accounts>['stripe_get_setup_intent']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.accounts>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.accounts>['stripe_get_setup_intent']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAccountsIdStripeGetSetupIntentIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.accounts>['stripe_get_setup_intent']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getAccountsIdStripeGetSetupIntentIndexQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseAccountsIdStripeGetSetupIntentIndex<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.accounts>['stripe_get_setup_intent']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.accounts>['stripe_get_setup_intent']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.accounts>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.accounts>['stripe_get_setup_intent']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAccountsIdStripeGetSetupIntentIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.accounts>['stripe_get_setup_intent']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getAccountsIdStripeGetSetupIntentIndexQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getAccountsIdStripePaymentMethodsIndexQueryKey(
  params: Parameters<typeof client.accounts>[0],
  options?: Parameters<ReturnType<typeof client.accounts>['stripe_payment_methods']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['accounts', '/accounts/{id}/stripe_payment_methods/', params, keyArgs] as const
}

export function getAccountsIdStripePaymentMethodsIndexQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.accounts>['stripe_payment_methods']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.accounts>['stripe_payment_methods']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.accounts>[0],
  options?: Parameters<ReturnType<typeof client.accounts>['stripe_payment_methods']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.accounts>['stripe_payment_methods']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getAccountsIdStripePaymentMethodsIndexQueryKey>
  >({
    queryKey: getAccountsIdStripePaymentMethodsIndexQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .accounts(params)
        .stripe_payment_methods.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useAccountsIdStripePaymentMethodsIndex<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.accounts>['stripe_payment_methods']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.accounts>['stripe_payment_methods']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.accounts>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.accounts>['stripe_payment_methods']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAccountsIdStripePaymentMethodsIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.accounts>['stripe_payment_methods']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getAccountsIdStripePaymentMethodsIndexQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseAccountsIdStripePaymentMethodsIndex<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.accounts>['stripe_payment_methods']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.accounts>['stripe_payment_methods']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.accounts>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.accounts>['stripe_payment_methods']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAccountsIdStripePaymentMethodsIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.accounts>['stripe_payment_methods']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getAccountsIdStripePaymentMethodsIndexQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPutAccountsIdStripeSetDefaultPaymentMethodIndexMutationKey() {
  return ['accounts', '/accounts/{id}/stripe_set_default_payment_method/', 'PUT'] as const
}

export function getPutAccountsIdStripeSetDefaultPaymentMethodIndexMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.accounts>['stripe_set_default_payment_method']['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.accounts>[0]) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<typeof client.accounts>['stripe_set_default_payment_method']['put']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<typeof client.accounts>['stripe_set_default_payment_method']['put']
      >[0]
      options?: Parameters<
        ReturnType<typeof client.accounts>['stripe_set_default_payment_method']['put']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutAccountsIdStripeSetDefaultPaymentMethodIndexMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .accounts(params)
        .stripe_set_default_payment_method.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutAccountsIdStripeSetDefaultPaymentMethodIndex<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.accounts>['stripe_set_default_payment_method']['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.accounts>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<typeof client.accounts>['stripe_set_default_payment_method']['put']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<typeof client.accounts>['stripe_set_default_payment_method']['put']
          >[0]
          options?: Parameters<
            ReturnType<typeof client.accounts>['stripe_set_default_payment_method']['put']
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
  const mutationDefaults = getPutAccountsIdStripeSetDefaultPaymentMethodIndexMutationOptions<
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

export function getAccountsIdStripeSetupIntentsIndexQueryKey(
  params: Parameters<typeof client.accounts>[0],
  options?: Parameters<ReturnType<typeof client.accounts>['stripe_setup_intents']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['accounts', '/accounts/{id}/stripe_setup_intents/', params, keyArgs] as const
}

export function getAccountsIdStripeSetupIntentsIndexQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.accounts>['stripe_setup_intents']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.accounts>['stripe_setup_intents']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.accounts>[0],
  options?: Parameters<ReturnType<typeof client.accounts>['stripe_setup_intents']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.accounts>['stripe_setup_intents']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getAccountsIdStripeSetupIntentsIndexQueryKey>
  >({
    queryKey: getAccountsIdStripeSetupIntentsIndexQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .accounts(params)
        .stripe_setup_intents.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useAccountsIdStripeSetupIntentsIndex<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.accounts>['stripe_setup_intents']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.accounts>['stripe_setup_intents']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.accounts>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.accounts>['stripe_setup_intents']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAccountsIdStripeSetupIntentsIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.accounts>['stripe_setup_intents']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getAccountsIdStripeSetupIntentsIndexQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseAccountsIdStripeSetupIntentsIndex<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.accounts>['stripe_setup_intents']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.accounts>['stripe_setup_intents']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.accounts>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.accounts>['stripe_setup_intents']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAccountsIdStripeSetupIntentsIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.accounts>['stripe_setup_intents']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getAccountsIdStripeSetupIntentsIndexQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getAccountsIdWorkersIndexQueryKey(
  params: Parameters<typeof client.accounts>[0],
  options?: Parameters<ReturnType<typeof client.accounts>['workers']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['accounts', '/accounts/{id}/workers/', params, keyArgs] as const
}

export function getAccountsIdWorkersIndexQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.accounts>['workers']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.accounts>['workers']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.accounts>[0],
  options?: Parameters<ReturnType<typeof client.accounts>['workers']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.accounts>['workers']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getAccountsIdWorkersIndexQueryKey>
  >({
    queryKey: getAccountsIdWorkersIndexQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .accounts(params)
        .workers.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useAccountsIdWorkersIndex<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.accounts>['workers']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.accounts>['workers']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.accounts>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.accounts>['workers']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAccountsIdWorkersIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.accounts>['workers']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getAccountsIdWorkersIndexQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseAccountsIdWorkersIndex<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.accounts>['workers']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.accounts>['workers']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.accounts>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.accounts>['workers']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAccountsIdWorkersIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.accounts>['workers']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getAccountsIdWorkersIndexQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostAccountsIdWorkersIndexMutationKey() {
  return ['accounts', '/accounts/{id}/workers/', 'POST'] as const
}

export function getPostAccountsIdWorkersIndexMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.accounts>['workers']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.accounts>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.accounts>['workers']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.accounts>['workers']['post']>[0]
      options?: Parameters<ReturnType<typeof client.accounts>['workers']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAccountsIdWorkersIndexMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.accounts(params).workers.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostAccountsIdWorkersIndex<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.accounts>['workers']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.accounts>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.accounts>['workers']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.accounts>['workers']['post']>[0]
          options?: Parameters<ReturnType<typeof client.accounts>['workers']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostAccountsIdWorkersIndexMutationOptions<TError, TOnMutateResult>(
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

export function getDeleteAccountsIdWorkersIndexMutationKey() {
  return ['accounts', '/accounts/{id}/workers/', 'DELETE'] as const
}

export function getDeleteAccountsIdWorkersIndexMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.accounts>['workers']['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.accounts>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.accounts>['workers']['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.accounts>['workers']['delete']>[0]
      options?: Parameters<ReturnType<typeof client.accounts>['workers']['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteAccountsIdWorkersIndexMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.accounts(params).workers.delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteAccountsIdWorkersIndex<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.accounts>['workers']['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.accounts>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.accounts>['workers']['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.accounts>['workers']['delete']>[0]
          options?: Parameters<ReturnType<typeof client.accounts>['workers']['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteAccountsIdWorkersIndexMutationOptions<TError, TOnMutateResult>(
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

export function getAddonsIndexQueryKey(options?: Parameters<typeof client.addons.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['addons', '/addons/', keyArgs] as const
}

export function getAddonsIndexQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.addons.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.addons.get>>['error'], null>,
>(options?: Parameters<typeof client.addons.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.addons.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getAddonsIndexQueryKey>
  >({
    queryKey: getAddonsIndexQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.addons.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useAddonsIndex<
  TData = Extract<Awaited<ReturnType<typeof client.addons.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.addons.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.addons.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getAddonsIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.addons.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getAddonsIndexQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseAddonsIndex<
  TData = Extract<Awaited<ReturnType<typeof client.addons.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.addons.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.addons.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getAddonsIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.addons.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getAddonsIndexQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getAddonsIdIndexQueryKey(
  params: Parameters<typeof client.addons>[0],
  options?: Parameters<ReturnType<typeof client.addons>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['addons', '/addons/{id}/', params, keyArgs] as const
}

export function getAddonsIdIndexQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.addons>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.addons>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.addons>[0],
  options?: Parameters<ReturnType<typeof client.addons>['get']>[0],
) {
  return queryOptions<
    Extract<Awaited<ReturnType<ReturnType<typeof client.addons>['get']>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getAddonsIdIndexQueryKey>
  >({
    queryKey: getAddonsIdIndexQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .addons(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useAddonsIdIndex<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.addons>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.addons>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.addons>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.addons>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAddonsIdIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.addons>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getAddonsIdIndexQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseAddonsIdIndex<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.addons>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.addons>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.addons>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.addons>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAddonsIdIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.addons>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getAddonsIdIndexQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostAuthenticateIndexMutationKey() {
  return ['authenticate', '/authenticate/', 'POST'] as const
}

export function getPostAuthenticateIndexMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.authenticate.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.authenticate.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.authenticate.post>[0]
      options?: Parameters<typeof client.authenticate.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAuthenticateIndexMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.authenticate.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostAuthenticateIndex<
  TError = Exclude<Awaited<ReturnType<typeof client.authenticate.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.authenticate.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.authenticate.post>[0]
          options?: Parameters<typeof client.authenticate.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostAuthenticateIndexMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getBillingCustomersIndexQueryKey(
  options?: Parameters<typeof client.billing.customers.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['billing', '/billing/customers/', keyArgs] as const
}

export function getBillingCustomersIndexQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.billing.customers.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.billing.customers.get>>['error'], null>,
>(options?: Parameters<typeof client.billing.customers.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.billing.customers.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getBillingCustomersIndexQueryKey>
  >({
    queryKey: getBillingCustomersIndexQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.billing.customers.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useBillingCustomersIndex<
  TData = Extract<
    Awaited<ReturnType<typeof client.billing.customers.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.billing.customers.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.billing.customers.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getBillingCustomersIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.billing.customers.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getBillingCustomersIndexQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseBillingCustomersIndex<
  TData = Extract<
    Awaited<ReturnType<typeof client.billing.customers.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.billing.customers.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.billing.customers.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getBillingCustomersIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.billing.customers.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getBillingCustomersIndexQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostBillingCustomersIndexMutationKey() {
  return ['billing', '/billing/customers/', 'POST'] as const
}

export function getPostBillingCustomersIndexMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.billing.customers.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.billing.customers.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.billing.customers.post>[0]
      options?: Parameters<typeof client.billing.customers.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostBillingCustomersIndexMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.billing.customers.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostBillingCustomersIndex<
  TError = Exclude<Awaited<ReturnType<typeof client.billing.customers.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.billing.customers.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.billing.customers.post>[0]
          options?: Parameters<typeof client.billing.customers.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostBillingCustomersIndexMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getBillingCustomersIdIndexQueryKey(
  params: Parameters<typeof client.billing.customers>[0],
  options?: Parameters<ReturnType<typeof client.billing.customers>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['billing', '/billing/customers/{id}/', params, keyArgs] as const
}

export function getBillingCustomersIdIndexQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.billing.customers>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.billing.customers>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.billing.customers>[0],
  options?: Parameters<ReturnType<typeof client.billing.customers>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.billing.customers>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getBillingCustomersIdIndexQueryKey>
  >({
    queryKey: getBillingCustomersIdIndexQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.billing
        .customers(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useBillingCustomersIdIndex<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.billing.customers>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.billing.customers>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.billing.customers>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.billing.customers>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getBillingCustomersIdIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.billing.customers>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getBillingCustomersIdIndexQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseBillingCustomersIdIndex<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.billing.customers>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.billing.customers>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.billing.customers>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.billing.customers>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getBillingCustomersIdIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.billing.customers>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getBillingCustomersIdIndexQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPutBillingCustomersIdIndexMutationKey() {
  return ['billing', '/billing/customers/{id}/', 'PUT'] as const
}

export function getPutBillingCustomersIdIndexMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.billing.customers>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.billing.customers>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.billing.customers>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.billing.customers>['put']>[0]
      options?: Parameters<ReturnType<typeof client.billing.customers>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutBillingCustomersIdIndexMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.billing.customers(params).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutBillingCustomersIdIndex<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.billing.customers>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.billing.customers>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.billing.customers>['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.billing.customers>['put']>[0]
          options?: Parameters<ReturnType<typeof client.billing.customers>['put']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutBillingCustomersIdIndexMutationOptions<TError, TOnMutateResult>(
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

export function getPatchBillingCustomersIdIndexMutationKey() {
  return ['billing', '/billing/customers/{id}/', 'PATCH'] as const
}

export function getPatchBillingCustomersIdIndexMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.billing.customers>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.billing.customers>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.billing.customers>['patch']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.billing.customers>['patch']>[0]
      options?: Parameters<ReturnType<typeof client.billing.customers>['patch']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchBillingCustomersIdIndexMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.billing.customers(params).patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchBillingCustomersIdIndex<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.billing.customers>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.billing.customers>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.billing.customers>['patch']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.billing.customers>['patch']>[0]
          options?: Parameters<ReturnType<typeof client.billing.customers>['patch']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPatchBillingCustomersIdIndexMutationOptions<TError, TOnMutateResult>(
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

export function getBillingCustomersIdClientTokenIndexQueryKey(
  params: Parameters<typeof client.billing.customers>[0],
  options?: Parameters<ReturnType<typeof client.billing.customers>['client_token']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['billing', '/billing/customers/{id}/client_token/', params, keyArgs] as const
}

export function getBillingCustomersIdClientTokenIndexQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.billing.customers>['client_token']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.billing.customers>['client_token']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.billing.customers>[0],
  options?: Parameters<ReturnType<typeof client.billing.customers>['client_token']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.billing.customers>['client_token']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getBillingCustomersIdClientTokenIndexQueryKey>
  >({
    queryKey: getBillingCustomersIdClientTokenIndexQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.billing
        .customers(params)
        .client_token.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useBillingCustomersIdClientTokenIndex<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.billing.customers>['client_token']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.billing.customers>['client_token']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.billing.customers>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.billing.customers>['client_token']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getBillingCustomersIdClientTokenIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.billing.customers>['client_token']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getBillingCustomersIdClientTokenIndexQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseBillingCustomersIdClientTokenIndex<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.billing.customers>['client_token']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.billing.customers>['client_token']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.billing.customers>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.billing.customers>['client_token']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getBillingCustomersIdClientTokenIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.billing.customers>['client_token']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getBillingCustomersIdClientTokenIndexQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getBillingInvoicesIndexQueryKey(
  options?: Parameters<typeof client.billing.invoices.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['billing', '/billing/invoices/', keyArgs] as const
}

export function getBillingInvoicesIndexQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.billing.invoices.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.billing.invoices.get>>['error'], null>,
>(options?: Parameters<typeof client.billing.invoices.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.billing.invoices.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getBillingInvoicesIndexQueryKey>
  >({
    queryKey: getBillingInvoicesIndexQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.billing.invoices.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useBillingInvoicesIndex<
  TData = Extract<Awaited<ReturnType<typeof client.billing.invoices.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.billing.invoices.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.billing.invoices.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getBillingInvoicesIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.billing.invoices.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getBillingInvoicesIndexQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseBillingInvoicesIndex<
  TData = Extract<Awaited<ReturnType<typeof client.billing.invoices.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.billing.invoices.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.billing.invoices.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getBillingInvoicesIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.billing.invoices.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getBillingInvoicesIndexQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getBillingInvoicesIdIndexQueryKey(
  params: Parameters<typeof client.billing.invoices>[0],
  options?: Parameters<ReturnType<typeof client.billing.invoices>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['billing', '/billing/invoices/{id}/', params, keyArgs] as const
}

export function getBillingInvoicesIdIndexQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.billing.invoices>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.billing.invoices>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.billing.invoices>[0],
  options?: Parameters<ReturnType<typeof client.billing.invoices>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.billing.invoices>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getBillingInvoicesIdIndexQueryKey>
  >({
    queryKey: getBillingInvoicesIdIndexQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.billing
        .invoices(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useBillingInvoicesIdIndex<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.billing.invoices>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.billing.invoices>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.billing.invoices>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.billing.invoices>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getBillingInvoicesIdIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.billing.invoices>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getBillingInvoicesIdIndexQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseBillingInvoicesIdIndex<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.billing.invoices>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.billing.invoices>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.billing.invoices>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.billing.invoices>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getBillingInvoicesIdIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.billing.invoices>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getBillingInvoicesIdIndexQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPutBillingInvoicesIdIndexMutationKey() {
  return ['billing', '/billing/invoices/{id}/', 'PUT'] as const
}

export function getPutBillingInvoicesIdIndexMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.billing.invoices>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.billing.invoices>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.billing.invoices>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.billing.invoices>['put']>[0]
      options?: Parameters<ReturnType<typeof client.billing.invoices>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutBillingInvoicesIdIndexMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.billing.invoices(params).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutBillingInvoicesIdIndex<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.billing.invoices>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.billing.invoices>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.billing.invoices>['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.billing.invoices>['put']>[0]
          options?: Parameters<ReturnType<typeof client.billing.invoices>['put']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutBillingInvoicesIdIndexMutationOptions<TError, TOnMutateResult>(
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

export function getPatchBillingInvoicesIdIndexMutationKey() {
  return ['billing', '/billing/invoices/{id}/', 'PATCH'] as const
}

export function getPatchBillingInvoicesIdIndexMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.billing.invoices>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.billing.invoices>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.billing.invoices>['patch']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.billing.invoices>['patch']>[0]
      options?: Parameters<ReturnType<typeof client.billing.invoices>['patch']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchBillingInvoicesIdIndexMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.billing.invoices(params).patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchBillingInvoicesIdIndex<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.billing.invoices>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.billing.invoices>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.billing.invoices>['patch']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.billing.invoices>['patch']>[0]
          options?: Parameters<ReturnType<typeof client.billing.invoices>['patch']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPatchBillingInvoicesIdIndexMutationOptions<TError, TOnMutateResult>(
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

export function getPostBillingInvoicesIdMarkAsPaidIndexMutationKey() {
  return ['billing', '/billing/invoices/{id}/mark_as_paid/', 'POST'] as const
}

export function getPostBillingInvoicesIdMarkAsPaidIndexMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.billing.invoices>['mark_as_paid']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.billing.invoices>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.billing.invoices>['mark_as_paid']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.billing.invoices>['mark_as_paid']['post']>[0]
      options?: Parameters<ReturnType<typeof client.billing.invoices>['mark_as_paid']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostBillingInvoicesIdMarkAsPaidIndexMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.billing.invoices(params).mark_as_paid.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostBillingInvoicesIdMarkAsPaidIndex<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.billing.invoices>['mark_as_paid']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.billing.invoices>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.billing.invoices>['mark_as_paid']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.billing.invoices>['mark_as_paid']['post']>[0]
          options?: Parameters<
            ReturnType<typeof client.billing.invoices>['mark_as_paid']['post']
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
  const mutationDefaults = getPostBillingInvoicesIdMarkAsPaidIndexMutationOptions<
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

export function getBillingStripePaymentsIndexQueryKey(
  options?: Parameters<typeof client.billing.stripe_payments.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['billing', '/billing/stripe_payments/', keyArgs] as const
}

export function getBillingStripePaymentsIndexQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.billing.stripe_payments.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.billing.stripe_payments.get>>['error'], null>,
>(options?: Parameters<typeof client.billing.stripe_payments.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.billing.stripe_payments.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getBillingStripePaymentsIndexQueryKey>
  >({
    queryKey: getBillingStripePaymentsIndexQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.billing.stripe_payments.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useBillingStripePaymentsIndex<
  TData = Extract<
    Awaited<ReturnType<typeof client.billing.stripe_payments.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.billing.stripe_payments.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.billing.stripe_payments.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getBillingStripePaymentsIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.billing.stripe_payments.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getBillingStripePaymentsIndexQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseBillingStripePaymentsIndex<
  TData = Extract<
    Awaited<ReturnType<typeof client.billing.stripe_payments.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.billing.stripe_payments.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.billing.stripe_payments.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getBillingStripePaymentsIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.billing.stripe_payments.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getBillingStripePaymentsIndexQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getBillingStripePaymentsIdIndexQueryKey(
  params: Parameters<typeof client.billing.stripe_payments>[0],
  options?: Parameters<ReturnType<typeof client.billing.stripe_payments>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['billing', '/billing/stripe_payments/{id}/', params, keyArgs] as const
}

export function getBillingStripePaymentsIdIndexQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.billing.stripe_payments>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.billing.stripe_payments>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.billing.stripe_payments>[0],
  options?: Parameters<ReturnType<typeof client.billing.stripe_payments>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.billing.stripe_payments>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getBillingStripePaymentsIdIndexQueryKey>
  >({
    queryKey: getBillingStripePaymentsIdIndexQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.billing
        .stripe_payments(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useBillingStripePaymentsIdIndex<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.billing.stripe_payments>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.billing.stripe_payments>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.billing.stripe_payments>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.billing.stripe_payments>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getBillingStripePaymentsIdIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.billing.stripe_payments>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getBillingStripePaymentsIdIndexQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseBillingStripePaymentsIdIndex<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.billing.stripe_payments>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.billing.stripe_payments>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.billing.stripe_payments>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.billing.stripe_payments>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getBillingStripePaymentsIdIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.billing.stripe_payments>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getBillingStripePaymentsIdIndexQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getBillingTransactionsIndexQueryKey(
  options?: Parameters<typeof client.billing.transactions.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['billing', '/billing/transactions/', keyArgs] as const
}

export function getBillingTransactionsIndexQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.billing.transactions.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.billing.transactions.get>>['error'], null>,
>(options?: Parameters<typeof client.billing.transactions.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.billing.transactions.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getBillingTransactionsIndexQueryKey>
  >({
    queryKey: getBillingTransactionsIndexQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.billing.transactions.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useBillingTransactionsIndex<
  TData = Extract<
    Awaited<ReturnType<typeof client.billing.transactions.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.billing.transactions.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.billing.transactions.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getBillingTransactionsIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.billing.transactions.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getBillingTransactionsIndexQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseBillingTransactionsIndex<
  TData = Extract<
    Awaited<ReturnType<typeof client.billing.transactions.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.billing.transactions.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.billing.transactions.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getBillingTransactionsIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.billing.transactions.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getBillingTransactionsIndexQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getBillingTransactionsIdIndexQueryKey(
  params: Parameters<typeof client.billing.transactions>[0],
  options?: Parameters<ReturnType<typeof client.billing.transactions>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['billing', '/billing/transactions/{id}/', params, keyArgs] as const
}

export function getBillingTransactionsIdIndexQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.billing.transactions>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.billing.transactions>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.billing.transactions>[0],
  options?: Parameters<ReturnType<typeof client.billing.transactions>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.billing.transactions>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getBillingTransactionsIdIndexQueryKey>
  >({
    queryKey: getBillingTransactionsIdIndexQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.billing
        .transactions(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useBillingTransactionsIdIndex<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.billing.transactions>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.billing.transactions>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.billing.transactions>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.billing.transactions>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getBillingTransactionsIdIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.billing.transactions>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getBillingTransactionsIdIndexQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseBillingTransactionsIdIndex<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.billing.transactions>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.billing.transactions>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.billing.transactions>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.billing.transactions>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getBillingTransactionsIdIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.billing.transactions>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getBillingTransactionsIdIndexQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getClientRolesIndexQueryKey(
  options?: Parameters<typeof client.client_roles.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['client_roles', '/client_roles/', keyArgs] as const
}

export function getClientRolesIndexQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.client_roles.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.client_roles.get>>['error'], null>,
>(options?: Parameters<typeof client.client_roles.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.client_roles.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getClientRolesIndexQueryKey>
  >({
    queryKey: getClientRolesIndexQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.client_roles.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useClientRolesIndex<
  TData = Extract<Awaited<ReturnType<typeof client.client_roles.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.client_roles.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.client_roles.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getClientRolesIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.client_roles.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getClientRolesIndexQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseClientRolesIndex<
  TData = Extract<Awaited<ReturnType<typeof client.client_roles.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.client_roles.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.client_roles.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getClientRolesIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.client_roles.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getClientRolesIndexQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostClientRolesIndexMutationKey() {
  return ['client_roles', '/client_roles/', 'POST'] as const
}

export function getPostClientRolesIndexMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.client_roles.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.client_roles.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.client_roles.post>[0]
      options?: Parameters<typeof client.client_roles.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostClientRolesIndexMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.client_roles.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostClientRolesIndex<
  TError = Exclude<Awaited<ReturnType<typeof client.client_roles.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.client_roles.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.client_roles.post>[0]
          options?: Parameters<typeof client.client_roles.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostClientRolesIndexMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getClientRolesIdIndexQueryKey(
  params: Parameters<typeof client.client_roles>[0],
  options?: Parameters<ReturnType<typeof client.client_roles>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['client_roles', '/client_roles/{id}/', params, keyArgs] as const
}

export function getClientRolesIdIndexQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.client_roles>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.client_roles>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.client_roles>[0],
  options?: Parameters<ReturnType<typeof client.client_roles>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.client_roles>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getClientRolesIdIndexQueryKey>
  >({
    queryKey: getClientRolesIdIndexQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .client_roles(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useClientRolesIdIndex<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.client_roles>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.client_roles>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.client_roles>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.client_roles>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getClientRolesIdIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.client_roles>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getClientRolesIdIndexQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseClientRolesIdIndex<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.client_roles>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.client_roles>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.client_roles>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.client_roles>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getClientRolesIdIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.client_roles>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getClientRolesIdIndexQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPutClientRolesIdIndexMutationKey() {
  return ['client_roles', '/client_roles/{id}/', 'PUT'] as const
}

export function getPutClientRolesIdIndexMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.client_roles>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.client_roles>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.client_roles>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.client_roles>['put']>[0]
      options?: Parameters<ReturnType<typeof client.client_roles>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutClientRolesIdIndexMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.client_roles(params).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutClientRolesIdIndex<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.client_roles>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.client_roles>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.client_roles>['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.client_roles>['put']>[0]
          options?: Parameters<ReturnType<typeof client.client_roles>['put']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutClientRolesIdIndexMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPatchClientRolesIdIndexMutationKey() {
  return ['client_roles', '/client_roles/{id}/', 'PATCH'] as const
}

export function getPatchClientRolesIdIndexMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.client_roles>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.client_roles>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.client_roles>['patch']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.client_roles>['patch']>[0]
      options?: Parameters<ReturnType<typeof client.client_roles>['patch']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchClientRolesIdIndexMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.client_roles(params).patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchClientRolesIdIndex<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.client_roles>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.client_roles>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.client_roles>['patch']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.client_roles>['patch']>[0]
          options?: Parameters<ReturnType<typeof client.client_roles>['patch']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPatchClientRolesIdIndexMutationOptions<TError, TOnMutateResult>(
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

export function getPostClientRolesIdNotifyIndexMutationKey() {
  return ['client_roles', '/client_roles/{id}/notify/', 'POST'] as const
}

export function getPostClientRolesIdNotifyIndexMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.client_roles>['notify']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.client_roles>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.client_roles>['notify']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.client_roles>['notify']['post']>[0]
      options?: Parameters<ReturnType<typeof client.client_roles>['notify']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostClientRolesIdNotifyIndexMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.client_roles(params).notify.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostClientRolesIdNotifyIndex<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.client_roles>['notify']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.client_roles>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.client_roles>['notify']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.client_roles>['notify']['post']>[0]
          options?: Parameters<ReturnType<typeof client.client_roles>['notify']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostClientRolesIdNotifyIndexMutationOptions<TError, TOnMutateResult>(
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

export function getClientsIndexQueryKey(options?: Parameters<typeof client.clients.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['clients', '/clients/', keyArgs] as const
}

export function getClientsIndexQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.clients.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.clients.get>>['error'], null>,
>(options?: Parameters<typeof client.clients.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.clients.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getClientsIndexQueryKey>
  >({
    queryKey: getClientsIndexQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.clients.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useClientsIndex<
  TData = Extract<Awaited<ReturnType<typeof client.clients.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.clients.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.clients.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getClientsIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.clients.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getClientsIndexQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseClientsIndex<
  TData = Extract<Awaited<ReturnType<typeof client.clients.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.clients.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.clients.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getClientsIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.clients.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getClientsIndexQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostClientsIndexMutationKey() {
  return ['clients', '/clients/', 'POST'] as const
}

export function getPostClientsIndexMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.clients.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.clients.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.clients.post>[0]
      options?: Parameters<typeof client.clients.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostClientsIndexMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.clients.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostClientsIndex<
  TError = Exclude<Awaited<ReturnType<typeof client.clients.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.clients.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.clients.post>[0]
          options?: Parameters<typeof client.clients.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostClientsIndexMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getClientsIdIndexQueryKey(
  params: Parameters<typeof client.clients>[0],
  options?: Parameters<ReturnType<typeof client.clients>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['clients', '/clients/{id}/', params, keyArgs] as const
}

export function getClientsIdIndexQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.clients>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.clients>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.clients>[0],
  options?: Parameters<ReturnType<typeof client.clients>['get']>[0],
) {
  return queryOptions<
    Extract<Awaited<ReturnType<ReturnType<typeof client.clients>['get']>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getClientsIdIndexQueryKey>
  >({
    queryKey: getClientsIdIndexQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .clients(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useClientsIdIndex<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.clients>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.clients>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.clients>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.clients>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getClientsIdIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.clients>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getClientsIdIndexQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseClientsIdIndex<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.clients>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.clients>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.clients>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.clients>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getClientsIdIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.clients>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getClientsIdIndexQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPutClientsIdIndexMutationKey() {
  return ['clients', '/clients/{id}/', 'PUT'] as const
}

export function getPutClientsIdIndexMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.clients>['put']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.clients>[0]) {
  return mutationOptions<
    Extract<Awaited<ReturnType<ReturnType<typeof client.clients>['put']>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.clients>['put']>[0]
      options?: Parameters<ReturnType<typeof client.clients>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutClientsIdIndexMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.clients(params).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutClientsIdIndex<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.clients>['put']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.clients>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.clients>['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.clients>['put']>[0]
          options?: Parameters<ReturnType<typeof client.clients>['put']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutClientsIdIndexMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPatchClientsIdIndexMutationKey() {
  return ['clients', '/clients/{id}/', 'PATCH'] as const
}

export function getPatchClientsIdIndexMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.clients>['patch']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.clients>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.clients>['patch']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.clients>['patch']>[0]
      options?: Parameters<ReturnType<typeof client.clients>['patch']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchClientsIdIndexMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.clients(params).patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchClientsIdIndex<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.clients>['patch']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.clients>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.clients>['patch']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.clients>['patch']>[0]
          options?: Parameters<ReturnType<typeof client.clients>['patch']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPatchClientsIdIndexMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getConfigurationsIndexQueryKey(
  options?: Parameters<typeof client.configurations.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['configurations', '/configurations/', keyArgs] as const
}

export function getConfigurationsIndexQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.configurations.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.configurations.get>>['error'], null>,
>(options?: Parameters<typeof client.configurations.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.configurations.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getConfigurationsIndexQueryKey>
  >({
    queryKey: getConfigurationsIndexQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.configurations.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useConfigurationsIndex<
  TData = Extract<Awaited<ReturnType<typeof client.configurations.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.configurations.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.configurations.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getConfigurationsIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.configurations.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getConfigurationsIndexQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseConfigurationsIndex<
  TData = Extract<Awaited<ReturnType<typeof client.configurations.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.configurations.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.configurations.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getConfigurationsIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.configurations.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getConfigurationsIndexQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getContactAddressExportsIndexQueryKey(
  options?: Parameters<typeof client.contact_address_exports.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['contact_address_exports', '/contact_address_exports/', keyArgs] as const
}

export function getContactAddressExportsIndexQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.contact_address_exports.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.contact_address_exports.get>>['error'], null>,
>(options?: Parameters<typeof client.contact_address_exports.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.contact_address_exports.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getContactAddressExportsIndexQueryKey>
  >({
    queryKey: getContactAddressExportsIndexQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.contact_address_exports.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useContactAddressExportsIndex<
  TData = Extract<
    Awaited<ReturnType<typeof client.contact_address_exports.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.contact_address_exports.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.contact_address_exports.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getContactAddressExportsIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.contact_address_exports.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getContactAddressExportsIndexQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseContactAddressExportsIndex<
  TData = Extract<
    Awaited<ReturnType<typeof client.contact_address_exports.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.contact_address_exports.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.contact_address_exports.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getContactAddressExportsIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.contact_address_exports.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getContactAddressExportsIndexQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getContactAddressImportIndexQueryKey(
  options?: Parameters<typeof client.contact_address_import.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['contact_address_import', '/contact_address_import/', keyArgs] as const
}

export function getContactAddressImportIndexQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.contact_address_import.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.contact_address_import.get>>['error'], null>,
>(options?: Parameters<typeof client.contact_address_import.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.contact_address_import.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getContactAddressImportIndexQueryKey>
  >({
    queryKey: getContactAddressImportIndexQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.contact_address_import.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useContactAddressImportIndex<
  TData = Extract<
    Awaited<ReturnType<typeof client.contact_address_import.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.contact_address_import.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.contact_address_import.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getContactAddressImportIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.contact_address_import.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getContactAddressImportIndexQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseContactAddressImportIndex<
  TData = Extract<
    Awaited<ReturnType<typeof client.contact_address_import.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.contact_address_import.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.contact_address_import.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getContactAddressImportIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.contact_address_import.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getContactAddressImportIndexQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostContactAddressImportIndexMutationKey() {
  return ['contact_address_import', '/contact_address_import/', 'POST'] as const
}

export function getPostContactAddressImportIndexMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.contact_address_import.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.contact_address_import.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.contact_address_import.post>[0]
      options?: Parameters<typeof client.contact_address_import.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostContactAddressImportIndexMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.contact_address_import.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostContactAddressImportIndex<
  TError = Exclude<Awaited<ReturnType<typeof client.contact_address_import.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.contact_address_import.post>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<typeof client.contact_address_import.post>[0]
          options?: Parameters<typeof client.contact_address_import.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostContactAddressImportIndexMutationOptions<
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

export function getContactAddressImportIdIndexQueryKey(
  params: Parameters<typeof client.contact_address_import>[0],
  options?: Parameters<ReturnType<typeof client.contact_address_import>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['contact_address_import', '/contact_address_import/{id}/', params, keyArgs] as const
}

export function getContactAddressImportIdIndexQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.contact_address_import>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.contact_address_import>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.contact_address_import>[0],
  options?: Parameters<ReturnType<typeof client.contact_address_import>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.contact_address_import>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getContactAddressImportIdIndexQueryKey>
  >({
    queryKey: getContactAddressImportIdIndexQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .contact_address_import(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useContactAddressImportIdIndex<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.contact_address_import>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.contact_address_import>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.contact_address_import>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.contact_address_import>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getContactAddressImportIdIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.contact_address_import>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getContactAddressImportIdIndexQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseContactAddressImportIdIndex<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.contact_address_import>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.contact_address_import>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.contact_address_import>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.contact_address_import>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getContactAddressImportIdIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.contact_address_import>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getContactAddressImportIdIndexQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getContactAddressesIndexQueryKey(
  options?: Parameters<typeof client.contact_addresses.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['contact_addresses', '/contact_addresses/', keyArgs] as const
}

export function getContactAddressesIndexQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.contact_addresses.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.contact_addresses.get>>['error'], null>,
>(options?: Parameters<typeof client.contact_addresses.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.contact_addresses.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getContactAddressesIndexQueryKey>
  >({
    queryKey: getContactAddressesIndexQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.contact_addresses.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useContactAddressesIndex<
  TData = Extract<
    Awaited<ReturnType<typeof client.contact_addresses.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.contact_addresses.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.contact_addresses.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getContactAddressesIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.contact_addresses.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getContactAddressesIndexQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseContactAddressesIndex<
  TData = Extract<
    Awaited<ReturnType<typeof client.contact_addresses.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.contact_addresses.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.contact_addresses.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getContactAddressesIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.contact_addresses.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getContactAddressesIndexQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostContactAddressesIndexMutationKey() {
  return ['contact_addresses', '/contact_addresses/', 'POST'] as const
}

export function getPostContactAddressesIndexMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.contact_addresses.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.contact_addresses.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.contact_addresses.post>[0]
      options?: Parameters<typeof client.contact_addresses.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostContactAddressesIndexMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.contact_addresses.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostContactAddressesIndex<
  TError = Exclude<Awaited<ReturnType<typeof client.contact_addresses.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.contact_addresses.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.contact_addresses.post>[0]
          options?: Parameters<typeof client.contact_addresses.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostContactAddressesIndexMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getContactAddressesIdIndexQueryKey(
  params: Parameters<typeof client.contact_addresses>[0],
  options?: Parameters<ReturnType<typeof client.contact_addresses>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['contact_addresses', '/contact_addresses/{id}/', params, keyArgs] as const
}

export function getContactAddressesIdIndexQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.contact_addresses>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.contact_addresses>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.contact_addresses>[0],
  options?: Parameters<ReturnType<typeof client.contact_addresses>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.contact_addresses>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getContactAddressesIdIndexQueryKey>
  >({
    queryKey: getContactAddressesIdIndexQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .contact_addresses(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useContactAddressesIdIndex<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.contact_addresses>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.contact_addresses>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.contact_addresses>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.contact_addresses>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getContactAddressesIdIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.contact_addresses>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getContactAddressesIdIndexQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseContactAddressesIdIndex<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.contact_addresses>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.contact_addresses>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.contact_addresses>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.contact_addresses>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getContactAddressesIdIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.contact_addresses>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getContactAddressesIdIndexQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPutContactAddressesIdIndexMutationKey() {
  return ['contact_addresses', '/contact_addresses/{id}/', 'PUT'] as const
}

export function getPutContactAddressesIdIndexMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.contact_addresses>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.contact_addresses>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.contact_addresses>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.contact_addresses>['put']>[0]
      options?: Parameters<ReturnType<typeof client.contact_addresses>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutContactAddressesIdIndexMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.contact_addresses(params).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutContactAddressesIdIndex<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.contact_addresses>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.contact_addresses>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.contact_addresses>['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.contact_addresses>['put']>[0]
          options?: Parameters<ReturnType<typeof client.contact_addresses>['put']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutContactAddressesIdIndexMutationOptions<TError, TOnMutateResult>(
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

export function getPatchContactAddressesIdIndexMutationKey() {
  return ['contact_addresses', '/contact_addresses/{id}/', 'PATCH'] as const
}

export function getPatchContactAddressesIdIndexMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.contact_addresses>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.contact_addresses>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.contact_addresses>['patch']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.contact_addresses>['patch']>[0]
      options?: Parameters<ReturnType<typeof client.contact_addresses>['patch']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchContactAddressesIdIndexMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.contact_addresses(params).patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchContactAddressesIdIndex<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.contact_addresses>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.contact_addresses>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.contact_addresses>['patch']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.contact_addresses>['patch']>[0]
          options?: Parameters<ReturnType<typeof client.contact_addresses>['patch']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPatchContactAddressesIdIndexMutationOptions<TError, TOnMutateResult>(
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

export function getDevicesIndexQueryKey(options?: Parameters<typeof client.devices.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['devices', '/devices/', keyArgs] as const
}

export function getDevicesIndexQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.devices.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.devices.get>>['error'], null>,
>(options?: Parameters<typeof client.devices.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.devices.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getDevicesIndexQueryKey>
  >({
    queryKey: getDevicesIndexQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.devices.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useDevicesIndex<
  TData = Extract<Awaited<ReturnType<typeof client.devices.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.devices.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.devices.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getDevicesIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.devices.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getDevicesIndexQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseDevicesIndex<
  TData = Extract<Awaited<ReturnType<typeof client.devices.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.devices.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.devices.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getDevicesIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.devices.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getDevicesIndexQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostDevicesIndexMutationKey() {
  return ['devices', '/devices/', 'POST'] as const
}

export function getPostDevicesIndexMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.devices.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.devices.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.devices.post>[0]
      options?: Parameters<typeof client.devices.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostDevicesIndexMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.devices.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostDevicesIndex<
  TError = Exclude<Awaited<ReturnType<typeof client.devices.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.devices.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.devices.post>[0]
          options?: Parameters<typeof client.devices.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostDevicesIndexMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDevicesIdIndexQueryKey(
  params: Parameters<typeof client.devices>[0],
  options?: Parameters<ReturnType<typeof client.devices>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['devices', '/devices/{id}/', params, keyArgs] as const
}

export function getDevicesIdIndexQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.devices>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.devices>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.devices>[0],
  options?: Parameters<ReturnType<typeof client.devices>['get']>[0],
) {
  return queryOptions<
    Extract<Awaited<ReturnType<ReturnType<typeof client.devices>['get']>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getDevicesIdIndexQueryKey>
  >({
    queryKey: getDevicesIdIndexQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .devices(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useDevicesIdIndex<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.devices>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.devices>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.devices>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.devices>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getDevicesIdIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.devices>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getDevicesIdIndexQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseDevicesIdIndex<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.devices>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.devices>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.devices>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.devices>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getDevicesIdIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.devices>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getDevicesIdIndexQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getDocsSchemaIndexQueryKey(options?: Parameters<typeof client.docs.schema.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['docs', '/docs/schema/', keyArgs] as const
}

export function getDocsSchemaIndexQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.docs.schema.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.docs.schema.get>>['error'], null>,
>(options?: Parameters<typeof client.docs.schema.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.docs.schema.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getDocsSchemaIndexQueryKey>
  >({
    queryKey: getDocsSchemaIndexQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.docs.schema.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useDocsSchemaIndex<
  TData = Extract<Awaited<ReturnType<typeof client.docs.schema.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.docs.schema.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.docs.schema.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getDocsSchemaIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.docs.schema.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getDocsSchemaIndexQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseDocsSchemaIndex<
  TData = Extract<Awaited<ReturnType<typeof client.docs.schema.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.docs.schema.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.docs.schema.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getDocsSchemaIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.docs.schema.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getDocsSchemaIndexQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getDocumentsIndexQueryKey(options?: Parameters<typeof client.documents.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['documents', '/documents/', keyArgs] as const
}

export function getDocumentsIndexQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.documents.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.documents.get>>['error'], null>,
>(options?: Parameters<typeof client.documents.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.documents.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getDocumentsIndexQueryKey>
  >({
    queryKey: getDocumentsIndexQueryKey(options),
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

export function useDocumentsIndex<
  TData = Extract<Awaited<ReturnType<typeof client.documents.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.documents.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.documents.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getDocumentsIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.documents.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getDocumentsIndexQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseDocumentsIndex<
  TData = Extract<Awaited<ReturnType<typeof client.documents.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.documents.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.documents.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getDocumentsIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.documents.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getDocumentsIndexQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostDocumentsIndexMutationKey() {
  return ['documents', '/documents/', 'POST'] as const
}

export function getPostDocumentsIndexMutationOptions<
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
    mutationKey: getPostDocumentsIndexMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.documents.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostDocumentsIndex<
  TError = Exclude<Awaited<ReturnType<typeof client.documents.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.documents.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.documents.post>[0]
          options?: Parameters<typeof client.documents.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostDocumentsIndexMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostDocumentsBatchDeleteIndexMutationKey() {
  return ['documents', '/documents/batch_delete/', 'POST'] as const
}

export function getPostDocumentsBatchDeleteIndexMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.documents.batch_delete.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.documents.batch_delete.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.documents.batch_delete.post>[0]
      options?: Parameters<typeof client.documents.batch_delete.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostDocumentsBatchDeleteIndexMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.documents.batch_delete.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostDocumentsBatchDeleteIndex<
  TError = Exclude<Awaited<ReturnType<typeof client.documents.batch_delete.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.documents.batch_delete.post>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<typeof client.documents.batch_delete.post>[0]
          options?: Parameters<typeof client.documents.batch_delete.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostDocumentsBatchDeleteIndexMutationOptions<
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

export function getDocumentsIdIndexQueryKey(
  params: Parameters<typeof client.documents>[0],
  options?: Parameters<ReturnType<typeof client.documents>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['documents', '/documents/{id}/', params, keyArgs] as const
}

export function getDocumentsIdIndexQueryOptions<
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
    ReturnType<typeof getDocumentsIdIndexQueryKey>
  >({
    queryKey: getDocumentsIdIndexQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .documents(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useDocumentsIdIndex<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.documents>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.documents>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.documents>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.documents>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getDocumentsIdIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.documents>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getDocumentsIdIndexQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseDocumentsIdIndex<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.documents>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.documents>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.documents>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.documents>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getDocumentsIdIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.documents>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getDocumentsIdIndexQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getDeleteDocumentsIdIndexMutationKey() {
  return ['documents', '/documents/{id}/', 'DELETE'] as const
}

export function getDeleteDocumentsIdIndexMutationOptions<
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
    mutationKey: getDeleteDocumentsIdIndexMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.documents(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteDocumentsIdIndex<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.documents>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.documents>[0],
  options?: {
    mutation?: Omit<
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
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteDocumentsIdIndexMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getEmailsIndexQueryKey(options?: Parameters<typeof client.emails.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['emails', '/emails/', keyArgs] as const
}

export function getEmailsIndexQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.emails.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.emails.get>>['error'], null>,
>(options?: Parameters<typeof client.emails.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.emails.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getEmailsIndexQueryKey>
  >({
    queryKey: getEmailsIndexQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.emails.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useEmailsIndex<
  TData = Extract<Awaited<ReturnType<typeof client.emails.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.emails.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.emails.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getEmailsIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.emails.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getEmailsIndexQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseEmailsIndex<
  TData = Extract<Awaited<ReturnType<typeof client.emails.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.emails.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.emails.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getEmailsIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.emails.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getEmailsIndexQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostEmailsIndexMutationKey() {
  return ['emails', '/emails/', 'POST'] as const
}

export function getPostEmailsIndexMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.emails.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.emails.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.emails.post>[0]
      options?: Parameters<typeof client.emails.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostEmailsIndexMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.emails.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostEmailsIndex<
  TError = Exclude<Awaited<ReturnType<typeof client.emails.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.emails.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.emails.post>[0]
          options?: Parameters<typeof client.emails.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostEmailsIndexMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getEmailsIdIndexQueryKey(
  params: Parameters<typeof client.emails>[0],
  options?: Parameters<ReturnType<typeof client.emails>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['emails', '/emails/{id}/', params, keyArgs] as const
}

export function getEmailsIdIndexQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.emails>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.emails>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.emails>[0],
  options?: Parameters<ReturnType<typeof client.emails>['get']>[0],
) {
  return queryOptions<
    Extract<Awaited<ReturnType<ReturnType<typeof client.emails>['get']>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getEmailsIdIndexQueryKey>
  >({
    queryKey: getEmailsIdIndexQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .emails(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useEmailsIdIndex<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.emails>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.emails>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.emails>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.emails>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getEmailsIdIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.emails>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getEmailsIdIndexQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseEmailsIdIndex<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.emails>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.emails>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.emails>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.emails>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getEmailsIdIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.emails>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getEmailsIdIndexQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPutEmailsIdIndexMutationKey() {
  return ['emails', '/emails/{id}/', 'PUT'] as const
}

export function getPutEmailsIdIndexMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.emails>['put']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.emails>[0]) {
  return mutationOptions<
    Extract<Awaited<ReturnType<ReturnType<typeof client.emails>['put']>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.emails>['put']>[0]
      options?: Parameters<ReturnType<typeof client.emails>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutEmailsIdIndexMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.emails(params).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutEmailsIdIndex<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.emails>['put']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.emails>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.emails>['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.emails>['put']>[0]
          options?: Parameters<ReturnType<typeof client.emails>['put']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutEmailsIdIndexMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDeleteEmailsIdIndexMutationKey() {
  return ['emails', '/emails/{id}/', 'DELETE'] as const
}

export function getDeleteEmailsIdIndexMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.emails>['delete']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.emails>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.emails>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.emails>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.emails>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteEmailsIdIndexMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.emails(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteEmailsIdIndex<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.emails>['delete']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.emails>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.emails>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.emails>['delete']>[0]
          options?: Parameters<ReturnType<typeof client.emails>['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteEmailsIdIndexMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPatchEmailsIdIndexMutationKey() {
  return ['emails', '/emails/{id}/', 'PATCH'] as const
}

export function getPatchEmailsIdIndexMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.emails>['patch']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.emails>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.emails>['patch']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.emails>['patch']>[0]
      options?: Parameters<ReturnType<typeof client.emails>['patch']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchEmailsIdIndexMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.emails(params).patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchEmailsIdIndex<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.emails>['patch']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.emails>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.emails>['patch']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.emails>['patch']>[0]
          options?: Parameters<ReturnType<typeof client.emails>['patch']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPatchEmailsIdIndexMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostEmailsIdResendIndexMutationKey() {
  return ['emails', '/emails/{id}/resend/', 'POST'] as const
}

export function getPostEmailsIdResendIndexMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.emails>['resend']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.emails>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.emails>['resend']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.emails>['resend']['post']>[0]
      options?: Parameters<ReturnType<typeof client.emails>['resend']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostEmailsIdResendIndexMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.emails(params).resend.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostEmailsIdResendIndex<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.emails>['resend']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.emails>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.emails>['resend']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.emails>['resend']['post']>[0]
          options?: Parameters<ReturnType<typeof client.emails>['resend']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostEmailsIdResendIndexMutationOptions<TError, TOnMutateResult>(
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

export function getExportsIndexQueryKey(options?: Parameters<typeof client.exports.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['exports', '/exports/', keyArgs] as const
}

export function getExportsIndexQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.exports.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.exports.get>>['error'], null>,
>(options?: Parameters<typeof client.exports.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.exports.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getExportsIndexQueryKey>
  >({
    queryKey: getExportsIndexQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.exports.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useExportsIndex<
  TData = Extract<Awaited<ReturnType<typeof client.exports.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.exports.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.exports.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getExportsIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.exports.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getExportsIndexQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseExportsIndex<
  TData = Extract<Awaited<ReturnType<typeof client.exports.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.exports.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.exports.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getExportsIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.exports.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getExportsIndexQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostExportsIndexMutationKey() {
  return ['exports', '/exports/', 'POST'] as const
}

export function getPostExportsIndexMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.exports.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.exports.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.exports.post>[0]
      options?: Parameters<typeof client.exports.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostExportsIndexMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.exports.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostExportsIndex<
  TError = Exclude<Awaited<ReturnType<typeof client.exports.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.exports.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.exports.post>[0]
          options?: Parameters<typeof client.exports.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostExportsIndexMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getExportsIdIndexQueryKey(
  params: Parameters<typeof client.exports>[0],
  options?: Parameters<ReturnType<typeof client.exports>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['exports', '/exports/{id}/', params, keyArgs] as const
}

export function getExportsIdIndexQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.exports>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.exports>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.exports>[0],
  options?: Parameters<ReturnType<typeof client.exports>['get']>[0],
) {
  return queryOptions<
    Extract<Awaited<ReturnType<ReturnType<typeof client.exports>['get']>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getExportsIdIndexQueryKey>
  >({
    queryKey: getExportsIdIndexQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .exports(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useExportsIdIndex<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.exports>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.exports>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.exports>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.exports>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getExportsIdIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.exports>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getExportsIdIndexQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseExportsIdIndex<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.exports>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.exports>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.exports>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.exports>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getExportsIdIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.exports>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getExportsIdIndexQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPutExportsIdIndexMutationKey() {
  return ['exports', '/exports/{id}/', 'PUT'] as const
}

export function getPutExportsIdIndexMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.exports>['put']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.exports>[0]) {
  return mutationOptions<
    Extract<Awaited<ReturnType<ReturnType<typeof client.exports>['put']>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.exports>['put']>[0]
      options?: Parameters<ReturnType<typeof client.exports>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutExportsIdIndexMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.exports(params).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutExportsIdIndex<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.exports>['put']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.exports>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.exports>['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.exports>['put']>[0]
          options?: Parameters<ReturnType<typeof client.exports>['put']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutExportsIdIndexMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDeleteExportsIdIndexMutationKey() {
  return ['exports', '/exports/{id}/', 'DELETE'] as const
}

export function getDeleteExportsIdIndexMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.exports>['delete']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.exports>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.exports>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.exports>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.exports>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteExportsIdIndexMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.exports(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteExportsIdIndex<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.exports>['delete']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.exports>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.exports>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.exports>['delete']>[0]
          options?: Parameters<ReturnType<typeof client.exports>['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteExportsIdIndexMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPatchExportsIdIndexMutationKey() {
  return ['exports', '/exports/{id}/', 'PATCH'] as const
}

export function getPatchExportsIdIndexMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.exports>['patch']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.exports>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.exports>['patch']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.exports>['patch']>[0]
      options?: Parameters<ReturnType<typeof client.exports>['patch']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchExportsIdIndexMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.exports(params).patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchExportsIdIndex<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.exports>['patch']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.exports>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.exports>['patch']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.exports>['patch']>[0]
          options?: Parameters<ReturnType<typeof client.exports>['patch']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPatchExportsIdIndexMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getFileUploadsIndexQueryKey(
  options?: Parameters<typeof client.file_uploads.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['file_uploads', '/file_uploads/', keyArgs] as const
}

export function getFileUploadsIndexQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.file_uploads.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.file_uploads.get>>['error'], null>,
>(options?: Parameters<typeof client.file_uploads.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.file_uploads.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getFileUploadsIndexQueryKey>
  >({
    queryKey: getFileUploadsIndexQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.file_uploads.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useFileUploadsIndex<
  TData = Extract<Awaited<ReturnType<typeof client.file_uploads.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.file_uploads.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.file_uploads.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getFileUploadsIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.file_uploads.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getFileUploadsIndexQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseFileUploadsIndex<
  TData = Extract<Awaited<ReturnType<typeof client.file_uploads.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.file_uploads.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.file_uploads.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getFileUploadsIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.file_uploads.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getFileUploadsIndexQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostFileUploadsIndexMutationKey() {
  return ['file_uploads', '/file_uploads/', 'POST'] as const
}

export function getPostFileUploadsIndexMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.file_uploads.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.file_uploads.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.file_uploads.post>[0]
      options?: Parameters<typeof client.file_uploads.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostFileUploadsIndexMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.file_uploads.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostFileUploadsIndex<
  TError = Exclude<Awaited<ReturnType<typeof client.file_uploads.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.file_uploads.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.file_uploads.post>[0]
          options?: Parameters<typeof client.file_uploads.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostFileUploadsIndexMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getFileUploadsIdIndexQueryKey(
  params: Parameters<typeof client.file_uploads>[0],
  options?: Parameters<ReturnType<typeof client.file_uploads>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['file_uploads', '/file_uploads/{id}/', params, keyArgs] as const
}

export function getFileUploadsIdIndexQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.file_uploads>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.file_uploads>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.file_uploads>[0],
  options?: Parameters<ReturnType<typeof client.file_uploads>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.file_uploads>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getFileUploadsIdIndexQueryKey>
  >({
    queryKey: getFileUploadsIdIndexQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .file_uploads(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useFileUploadsIdIndex<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.file_uploads>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.file_uploads>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.file_uploads>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.file_uploads>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getFileUploadsIdIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.file_uploads>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getFileUploadsIdIndexQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseFileUploadsIdIndex<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.file_uploads>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.file_uploads>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.file_uploads>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.file_uploads>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getFileUploadsIdIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.file_uploads>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getFileUploadsIdIndexQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getFormrulesIndexQueryKey(options?: Parameters<typeof client.formrules.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['formrules', '/formrules/', keyArgs] as const
}

export function getFormrulesIndexQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.formrules.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.formrules.get>>['error'], null>,
>(options?: Parameters<typeof client.formrules.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.formrules.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getFormrulesIndexQueryKey>
  >({
    queryKey: getFormrulesIndexQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.formrules.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useFormrulesIndex<
  TData = Extract<Awaited<ReturnType<typeof client.formrules.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.formrules.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.formrules.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getFormrulesIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.formrules.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getFormrulesIndexQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseFormrulesIndex<
  TData = Extract<Awaited<ReturnType<typeof client.formrules.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.formrules.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.formrules.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getFormrulesIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.formrules.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getFormrulesIndexQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostFormrulesIndexMutationKey() {
  return ['formrules', '/formrules/', 'POST'] as const
}

export function getPostFormrulesIndexMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.formrules.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.formrules.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.formrules.post>[0]
      options?: Parameters<typeof client.formrules.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostFormrulesIndexMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.formrules.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostFormrulesIndex<
  TError = Exclude<Awaited<ReturnType<typeof client.formrules.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.formrules.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.formrules.post>[0]
          options?: Parameters<typeof client.formrules.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostFormrulesIndexMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getFormrulesIdIndexQueryKey(
  params: Parameters<typeof client.formrules>[0],
  options?: Parameters<ReturnType<typeof client.formrules>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['formrules', '/formrules/{id}/', params, keyArgs] as const
}

export function getFormrulesIdIndexQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.formrules>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.formrules>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.formrules>[0],
  options?: Parameters<ReturnType<typeof client.formrules>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.formrules>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getFormrulesIdIndexQueryKey>
  >({
    queryKey: getFormrulesIdIndexQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .formrules(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useFormrulesIdIndex<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.formrules>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.formrules>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.formrules>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.formrules>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getFormrulesIdIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.formrules>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getFormrulesIdIndexQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseFormrulesIdIndex<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.formrules>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.formrules>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.formrules>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.formrules>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getFormrulesIdIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.formrules>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getFormrulesIdIndexQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPutFormrulesIdIndexMutationKey() {
  return ['formrules', '/formrules/{id}/', 'PUT'] as const
}

export function getPutFormrulesIdIndexMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.formrules>['put']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.formrules>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.formrules>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.formrules>['put']>[0]
      options?: Parameters<ReturnType<typeof client.formrules>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutFormrulesIdIndexMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.formrules(params).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutFormrulesIdIndex<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.formrules>['put']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.formrules>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.formrules>['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.formrules>['put']>[0]
          options?: Parameters<ReturnType<typeof client.formrules>['put']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutFormrulesIdIndexMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDeleteFormrulesIdIndexMutationKey() {
  return ['formrules', '/formrules/{id}/', 'DELETE'] as const
}

export function getDeleteFormrulesIdIndexMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.formrules>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.formrules>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.formrules>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.formrules>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.formrules>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteFormrulesIdIndexMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.formrules(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteFormrulesIdIndex<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.formrules>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.formrules>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.formrules>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.formrules>['delete']>[0]
          options?: Parameters<ReturnType<typeof client.formrules>['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteFormrulesIdIndexMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPatchFormrulesIdIndexMutationKey() {
  return ['formrules', '/formrules/{id}/', 'PATCH'] as const
}

export function getPatchFormrulesIdIndexMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.formrules>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.formrules>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.formrules>['patch']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.formrules>['patch']>[0]
      options?: Parameters<ReturnType<typeof client.formrules>['patch']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchFormrulesIdIndexMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.formrules(params).patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchFormrulesIdIndex<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.formrules>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.formrules>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.formrules>['patch']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.formrules>['patch']>[0]
          options?: Parameters<ReturnType<typeof client.formrules>['patch']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPatchFormrulesIdIndexMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostIntegrationsIndexMutationKey() {
  return ['integrations', '/integrations/', 'POST'] as const
}

export function getPostIntegrationsIndexMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.integrations.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.integrations.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.integrations.post>[0]
      options?: Parameters<typeof client.integrations.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostIntegrationsIndexMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.integrations.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostIntegrationsIndex<
  TError = Exclude<Awaited<ReturnType<typeof client.integrations.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.integrations.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.integrations.post>[0]
          options?: Parameters<typeof client.integrations.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostIntegrationsIndexMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getMetafieldsIndexQueryKey(options?: Parameters<typeof client.metafields.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['metafields', '/metafields/', keyArgs] as const
}

export function getMetafieldsIndexQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.metafields.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.metafields.get>>['error'], null>,
>(options?: Parameters<typeof client.metafields.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.metafields.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getMetafieldsIndexQueryKey>
  >({
    queryKey: getMetafieldsIndexQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.metafields.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useMetafieldsIndex<
  TData = Extract<Awaited<ReturnType<typeof client.metafields.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.metafields.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.metafields.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getMetafieldsIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.metafields.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getMetafieldsIndexQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseMetafieldsIndex<
  TData = Extract<Awaited<ReturnType<typeof client.metafields.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.metafields.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.metafields.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getMetafieldsIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.metafields.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getMetafieldsIndexQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostMetafieldsIndexMutationKey() {
  return ['metafields', '/metafields/', 'POST'] as const
}

export function getPostMetafieldsIndexMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.metafields.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.metafields.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.metafields.post>[0]
      options?: Parameters<typeof client.metafields.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostMetafieldsIndexMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.metafields.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostMetafieldsIndex<
  TError = Exclude<Awaited<ReturnType<typeof client.metafields.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.metafields.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.metafields.post>[0]
          options?: Parameters<typeof client.metafields.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostMetafieldsIndexMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getMetafieldsIdIndexQueryKey(
  params: Parameters<typeof client.metafields>[0],
  options?: Parameters<ReturnType<typeof client.metafields>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['metafields', '/metafields/{id}/', params, keyArgs] as const
}

export function getMetafieldsIdIndexQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.metafields>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.metafields>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.metafields>[0],
  options?: Parameters<ReturnType<typeof client.metafields>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.metafields>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getMetafieldsIdIndexQueryKey>
  >({
    queryKey: getMetafieldsIdIndexQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .metafields(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useMetafieldsIdIndex<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.metafields>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.metafields>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.metafields>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.metafields>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getMetafieldsIdIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.metafields>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getMetafieldsIdIndexQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseMetafieldsIdIndex<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.metafields>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.metafields>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.metafields>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.metafields>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getMetafieldsIdIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.metafields>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getMetafieldsIdIndexQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPutMetafieldsIdIndexMutationKey() {
  return ['metafields', '/metafields/{id}/', 'PUT'] as const
}

export function getPutMetafieldsIdIndexMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.metafields>['put']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.metafields>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.metafields>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.metafields>['put']>[0]
      options?: Parameters<ReturnType<typeof client.metafields>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutMetafieldsIdIndexMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.metafields(params).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutMetafieldsIdIndex<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.metafields>['put']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.metafields>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.metafields>['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.metafields>['put']>[0]
          options?: Parameters<ReturnType<typeof client.metafields>['put']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutMetafieldsIdIndexMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDeleteMetafieldsIdIndexMutationKey() {
  return ['metafields', '/metafields/{id}/', 'DELETE'] as const
}

export function getDeleteMetafieldsIdIndexMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.metafields>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.metafields>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.metafields>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.metafields>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.metafields>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteMetafieldsIdIndexMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.metafields(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteMetafieldsIdIndex<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.metafields>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.metafields>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.metafields>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.metafields>['delete']>[0]
          options?: Parameters<ReturnType<typeof client.metafields>['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteMetafieldsIdIndexMutationOptions<TError, TOnMutateResult>(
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

export function getPatchMetafieldsIdIndexMutationKey() {
  return ['metafields', '/metafields/{id}/', 'PATCH'] as const
}

export function getPatchMetafieldsIdIndexMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.metafields>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.metafields>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.metafields>['patch']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.metafields>['patch']>[0]
      options?: Parameters<ReturnType<typeof client.metafields>['patch']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchMetafieldsIdIndexMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.metafields(params).patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchMetafieldsIdIndex<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.metafields>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.metafields>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.metafields>['patch']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.metafields>['patch']>[0]
          options?: Parameters<ReturnType<typeof client.metafields>['patch']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPatchMetafieldsIdIndexMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getNotificationTemplatesIndexQueryKey(
  options?: Parameters<typeof client.notification_templates.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['notification_templates', '/notification_templates/', keyArgs] as const
}

export function getNotificationTemplatesIndexQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.notification_templates.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.notification_templates.get>>['error'], null>,
>(options?: Parameters<typeof client.notification_templates.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.notification_templates.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getNotificationTemplatesIndexQueryKey>
  >({
    queryKey: getNotificationTemplatesIndexQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.notification_templates.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useNotificationTemplatesIndex<
  TData = Extract<
    Awaited<ReturnType<typeof client.notification_templates.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.notification_templates.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.notification_templates.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getNotificationTemplatesIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.notification_templates.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getNotificationTemplatesIndexQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseNotificationTemplatesIndex<
  TData = Extract<
    Awaited<ReturnType<typeof client.notification_templates.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.notification_templates.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.notification_templates.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getNotificationTemplatesIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.notification_templates.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getNotificationTemplatesIndexQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostNotificationTemplatesIndexMutationKey() {
  return ['notification_templates', '/notification_templates/', 'POST'] as const
}

export function getPostNotificationTemplatesIndexMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.notification_templates.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.notification_templates.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.notification_templates.post>[0]
      options?: Parameters<typeof client.notification_templates.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostNotificationTemplatesIndexMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.notification_templates.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostNotificationTemplatesIndex<
  TError = Exclude<Awaited<ReturnType<typeof client.notification_templates.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.notification_templates.post>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<typeof client.notification_templates.post>[0]
          options?: Parameters<typeof client.notification_templates.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostNotificationTemplatesIndexMutationOptions<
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

export function getNotificationTemplatesIdIndexQueryKey(
  params: Parameters<typeof client.notification_templates>[0],
  options?: Parameters<ReturnType<typeof client.notification_templates>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['notification_templates', '/notification_templates/{id}/', params, keyArgs] as const
}

export function getNotificationTemplatesIdIndexQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.notification_templates>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.notification_templates>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.notification_templates>[0],
  options?: Parameters<ReturnType<typeof client.notification_templates>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.notification_templates>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getNotificationTemplatesIdIndexQueryKey>
  >({
    queryKey: getNotificationTemplatesIdIndexQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .notification_templates(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useNotificationTemplatesIdIndex<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.notification_templates>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.notification_templates>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.notification_templates>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.notification_templates>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getNotificationTemplatesIdIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.notification_templates>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getNotificationTemplatesIdIndexQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseNotificationTemplatesIdIndex<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.notification_templates>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.notification_templates>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.notification_templates>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.notification_templates>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getNotificationTemplatesIdIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.notification_templates>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getNotificationTemplatesIdIndexQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPutNotificationTemplatesIdIndexMutationKey() {
  return ['notification_templates', '/notification_templates/{id}/', 'PUT'] as const
}

export function getPutNotificationTemplatesIdIndexMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.notification_templates>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.notification_templates>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.notification_templates>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.notification_templates>['put']>[0]
      options?: Parameters<ReturnType<typeof client.notification_templates>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutNotificationTemplatesIdIndexMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.notification_templates(params).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutNotificationTemplatesIdIndex<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.notification_templates>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.notification_templates>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.notification_templates>['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.notification_templates>['put']>[0]
          options?: Parameters<ReturnType<typeof client.notification_templates>['put']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutNotificationTemplatesIdIndexMutationOptions<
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

export function getDeleteNotificationTemplatesIdIndexMutationKey() {
  return ['notification_templates', '/notification_templates/{id}/', 'DELETE'] as const
}

export function getDeleteNotificationTemplatesIdIndexMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.notification_templates>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.notification_templates>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.notification_templates>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.notification_templates>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.notification_templates>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteNotificationTemplatesIdIndexMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.notification_templates(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteNotificationTemplatesIdIndex<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.notification_templates>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.notification_templates>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.notification_templates>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.notification_templates>['delete']>[0]
          options?: Parameters<ReturnType<typeof client.notification_templates>['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteNotificationTemplatesIdIndexMutationOptions<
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

export function getPatchNotificationTemplatesIdIndexMutationKey() {
  return ['notification_templates', '/notification_templates/{id}/', 'PATCH'] as const
}

export function getPatchNotificationTemplatesIdIndexMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.notification_templates>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.notification_templates>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.notification_templates>['patch']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.notification_templates>['patch']>[0]
      options?: Parameters<ReturnType<typeof client.notification_templates>['patch']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchNotificationTemplatesIdIndexMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.notification_templates(params).patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchNotificationTemplatesIdIndex<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.notification_templates>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.notification_templates>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.notification_templates>['patch']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.notification_templates>['patch']>[0]
          options?: Parameters<ReturnType<typeof client.notification_templates>['patch']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPatchNotificationTemplatesIdIndexMutationOptions<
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

export function getPostNotificationTemplatesIdRenderIndexMutationKey() {
  return ['notification_templates', '/notification_templates/{id}/render/', 'POST'] as const
}

export function getPostNotificationTemplatesIdRenderIndexMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.notification_templates>['render']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.notification_templates>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.notification_templates>['render']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.notification_templates>['render']['post']>[0]
      options?: Parameters<ReturnType<typeof client.notification_templates>['render']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostNotificationTemplatesIdRenderIndexMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.notification_templates(params).render.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostNotificationTemplatesIdRenderIndex<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.notification_templates>['render']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.notification_templates>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.notification_templates>['render']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.notification_templates>['render']['post']>[0]
          options?: Parameters<
            ReturnType<typeof client.notification_templates>['render']['post']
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
  const mutationDefaults = getPostNotificationTemplatesIdRenderIndexMutationOptions<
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

export function getNotificationsIndexQueryKey(
  options?: Parameters<typeof client.notifications.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['notifications', '/notifications/', keyArgs] as const
}

export function getNotificationsIndexQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.notifications.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.notifications.get>>['error'], null>,
>(options?: Parameters<typeof client.notifications.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.notifications.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getNotificationsIndexQueryKey>
  >({
    queryKey: getNotificationsIndexQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.notifications.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useNotificationsIndex<
  TData = Extract<Awaited<ReturnType<typeof client.notifications.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.notifications.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.notifications.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getNotificationsIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.notifications.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getNotificationsIndexQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseNotificationsIndex<
  TData = Extract<Awaited<ReturnType<typeof client.notifications.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.notifications.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.notifications.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getNotificationsIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.notifications.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getNotificationsIndexQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostNotificationsIndexMutationKey() {
  return ['notifications', '/notifications/', 'POST'] as const
}

export function getPostNotificationsIndexMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.notifications.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.notifications.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.notifications.post>[0]
      options?: Parameters<typeof client.notifications.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostNotificationsIndexMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.notifications.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostNotificationsIndex<
  TError = Exclude<Awaited<ReturnType<typeof client.notifications.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.notifications.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.notifications.post>[0]
          options?: Parameters<typeof client.notifications.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostNotificationsIndexMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getNotificationsIdIndexQueryKey(
  params: Parameters<typeof client.notifications>[0],
  options?: Parameters<ReturnType<typeof client.notifications>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['notifications', '/notifications/{id}/', params, keyArgs] as const
}

export function getNotificationsIdIndexQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.notifications>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.notifications>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.notifications>[0],
  options?: Parameters<ReturnType<typeof client.notifications>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.notifications>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getNotificationsIdIndexQueryKey>
  >({
    queryKey: getNotificationsIdIndexQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .notifications(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useNotificationsIdIndex<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.notifications>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.notifications>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.notifications>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.notifications>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getNotificationsIdIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.notifications>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getNotificationsIdIndexQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseNotificationsIdIndex<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.notifications>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.notifications>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.notifications>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.notifications>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getNotificationsIdIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.notifications>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getNotificationsIdIndexQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getOrdersIndexQueryKey(options?: Parameters<typeof client.orders.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['orders', '/orders/', keyArgs] as const
}

export function getOrdersIndexQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.orders.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.orders.get>>['error'], null>,
>(options?: Parameters<typeof client.orders.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.orders.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getOrdersIndexQueryKey>
  >({
    queryKey: getOrdersIndexQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.orders.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useOrdersIndex<
  TData = Extract<Awaited<ReturnType<typeof client.orders.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.orders.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.orders.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getOrdersIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.orders.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getOrdersIndexQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseOrdersIndex<
  TData = Extract<Awaited<ReturnType<typeof client.orders.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.orders.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.orders.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getOrdersIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.orders.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getOrdersIndexQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostOrdersIndexMutationKey() {
  return ['orders', '/orders/', 'POST'] as const
}

export function getPostOrdersIndexMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.orders.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.orders.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.orders.post>[0]
      options?: Parameters<typeof client.orders.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostOrdersIndexMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.orders.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostOrdersIndex<
  TError = Exclude<Awaited<ReturnType<typeof client.orders.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.orders.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.orders.post>[0]
          options?: Parameters<typeof client.orders.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostOrdersIndexMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getOrdersIdIndexQueryKey(params: Parameters<typeof client.orders>[0]) {
  return ['orders', '/orders/{id}/', params] as const
}

export function getOrdersIdIndexQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.orders>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.orders>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.orders>[0],
  options?: Parameters<ReturnType<typeof client.orders>['get']>[0],
) {
  return queryOptions<
    Extract<Awaited<ReturnType<ReturnType<typeof client.orders>['get']>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getOrdersIdIndexQueryKey>
  >({
    queryKey: getOrdersIdIndexQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .orders(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useOrdersIdIndex<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.orders>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.orders>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.orders>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.orders>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getOrdersIdIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.orders>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getOrdersIdIndexQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseOrdersIdIndex<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.orders>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.orders>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.orders>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.orders>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getOrdersIdIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.orders>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getOrdersIdIndexQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPutOrdersIdIndexMutationKey() {
  return ['orders', '/orders/{id}/', 'PUT'] as const
}

export function getPutOrdersIdIndexMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.orders>['put']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.orders>[0]) {
  return mutationOptions<
    Extract<Awaited<ReturnType<ReturnType<typeof client.orders>['put']>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.orders>['put']>[0]
      options?: Parameters<ReturnType<typeof client.orders>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutOrdersIdIndexMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.orders(params).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutOrdersIdIndex<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.orders>['put']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.orders>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.orders>['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.orders>['put']>[0]
          options?: Parameters<ReturnType<typeof client.orders>['put']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutOrdersIdIndexMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPatchOrdersIdIndexMutationKey() {
  return ['orders', '/orders/{id}/', 'PATCH'] as const
}

export function getPatchOrdersIdIndexMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.orders>['patch']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.orders>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.orders>['patch']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.orders>['patch']>[0]
      options?: Parameters<ReturnType<typeof client.orders>['patch']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchOrdersIdIndexMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.orders(params).patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchOrdersIdIndex<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.orders>['patch']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.orders>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.orders>['patch']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.orders>['patch']>[0]
          options?: Parameters<ReturnType<typeof client.orders>['patch']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPatchOrdersIdIndexMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostPasswordChangeIndexMutationKey() {
  return ['password_change', '/password_change/', 'POST'] as const
}

export function getPostPasswordChangeIndexMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.password_change.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.password_change.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.password_change.post>[0]
      options?: Parameters<typeof client.password_change.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostPasswordChangeIndexMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.password_change.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostPasswordChangeIndex<
  TError = Exclude<Awaited<ReturnType<typeof client.password_change.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.password_change.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.password_change.post>[0]
          options?: Parameters<typeof client.password_change.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostPasswordChangeIndexMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostPasswordResetIndexMutationKey() {
  return ['password_reset', '/password_reset/', 'POST'] as const
}

export function getPostPasswordResetIndexMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.password_reset.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.password_reset.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.password_reset.post>[0]
      options?: Parameters<typeof client.password_reset.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostPasswordResetIndexMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.password_reset.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostPasswordResetIndex<
  TError = Exclude<Awaited<ReturnType<typeof client.password_reset.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.password_reset.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.password_reset.post>[0]
          options?: Parameters<typeof client.password_reset.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostPasswordResetIndexMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostPasswordResetConfirmIndexMutationKey() {
  return ['password_reset_confirm', '/password_reset_confirm/', 'POST'] as const
}

export function getPostPasswordResetConfirmIndexMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.password_reset_confirm.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.password_reset_confirm.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.password_reset_confirm.post>[0]
      options?: Parameters<typeof client.password_reset_confirm.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostPasswordResetConfirmIndexMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.password_reset_confirm.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostPasswordResetConfirmIndex<
  TError = Exclude<Awaited<ReturnType<typeof client.password_reset_confirm.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.password_reset_confirm.post>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<typeof client.password_reset_confirm.post>[0]
          options?: Parameters<typeof client.password_reset_confirm.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostPasswordResetConfirmIndexMutationOptions<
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

export function getPushNotificationsIndexQueryKey(
  options?: Parameters<typeof client.push_notifications.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['push_notifications', '/push_notifications/', keyArgs] as const
}

export function getPushNotificationsIndexQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.push_notifications.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.push_notifications.get>>['error'], null>,
>(options?: Parameters<typeof client.push_notifications.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.push_notifications.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getPushNotificationsIndexQueryKey>
  >({
    queryKey: getPushNotificationsIndexQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.push_notifications.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function usePushNotificationsIndex<
  TData = Extract<
    Awaited<ReturnType<typeof client.push_notifications.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.push_notifications.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.push_notifications.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getPushNotificationsIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.push_notifications.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getPushNotificationsIndexQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspensePushNotificationsIndex<
  TData = Extract<
    Awaited<ReturnType<typeof client.push_notifications.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.push_notifications.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.push_notifications.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getPushNotificationsIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.push_notifications.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getPushNotificationsIndexQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostPushNotificationsIndexMutationKey() {
  return ['push_notifications', '/push_notifications/', 'POST'] as const
}

export function getPostPushNotificationsIndexMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.push_notifications.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.push_notifications.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.push_notifications.post>[0]
      options?: Parameters<typeof client.push_notifications.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostPushNotificationsIndexMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.push_notifications.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostPushNotificationsIndex<
  TError = Exclude<Awaited<ReturnType<typeof client.push_notifications.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.push_notifications.post>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<typeof client.push_notifications.post>[0]
          options?: Parameters<typeof client.push_notifications.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostPushNotificationsIndexMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPushNotificationsIdIndexQueryKey(
  params: Parameters<typeof client.push_notifications>[0],
  options?: Parameters<ReturnType<typeof client.push_notifications>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['push_notifications', '/push_notifications/{id}/', params, keyArgs] as const
}

export function getPushNotificationsIdIndexQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.push_notifications>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.push_notifications>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.push_notifications>[0],
  options?: Parameters<ReturnType<typeof client.push_notifications>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.push_notifications>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getPushNotificationsIdIndexQueryKey>
  >({
    queryKey: getPushNotificationsIdIndexQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .push_notifications(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function usePushNotificationsIdIndex<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.push_notifications>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.push_notifications>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.push_notifications>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.push_notifications>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getPushNotificationsIdIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.push_notifications>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getPushNotificationsIdIndexQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspensePushNotificationsIdIndex<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.push_notifications>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.push_notifications>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.push_notifications>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.push_notifications>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getPushNotificationsIdIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.push_notifications>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getPushNotificationsIdIndexQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPutPushNotificationsIdIndexMutationKey() {
  return ['push_notifications', '/push_notifications/{id}/', 'PUT'] as const
}

export function getPutPushNotificationsIdIndexMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.push_notifications>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.push_notifications>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.push_notifications>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.push_notifications>['put']>[0]
      options?: Parameters<ReturnType<typeof client.push_notifications>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutPushNotificationsIdIndexMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.push_notifications(params).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutPushNotificationsIdIndex<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.push_notifications>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.push_notifications>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.push_notifications>['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.push_notifications>['put']>[0]
          options?: Parameters<ReturnType<typeof client.push_notifications>['put']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutPushNotificationsIdIndexMutationOptions<TError, TOnMutateResult>(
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

export function getDeletePushNotificationsIdIndexMutationKey() {
  return ['push_notifications', '/push_notifications/{id}/', 'DELETE'] as const
}

export function getDeletePushNotificationsIdIndexMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.push_notifications>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.push_notifications>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.push_notifications>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.push_notifications>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.push_notifications>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeletePushNotificationsIdIndexMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.push_notifications(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeletePushNotificationsIdIndex<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.push_notifications>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.push_notifications>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.push_notifications>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.push_notifications>['delete']>[0]
          options?: Parameters<ReturnType<typeof client.push_notifications>['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeletePushNotificationsIdIndexMutationOptions<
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

export function getPatchPushNotificationsIdIndexMutationKey() {
  return ['push_notifications', '/push_notifications/{id}/', 'PATCH'] as const
}

export function getPatchPushNotificationsIdIndexMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.push_notifications>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.push_notifications>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.push_notifications>['patch']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.push_notifications>['patch']>[0]
      options?: Parameters<ReturnType<typeof client.push_notifications>['patch']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchPushNotificationsIdIndexMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.push_notifications(params).patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchPushNotificationsIdIndex<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.push_notifications>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.push_notifications>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.push_notifications>['patch']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.push_notifications>['patch']>[0]
          options?: Parameters<ReturnType<typeof client.push_notifications>['patch']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPatchPushNotificationsIdIndexMutationOptions<TError, TOnMutateResult>(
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

export function getPostPushNotificationsIdResendIndexMutationKey() {
  return ['push_notifications', '/push_notifications/{id}/resend/', 'POST'] as const
}

export function getPostPushNotificationsIdResendIndexMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.push_notifications>['resend']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.push_notifications>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.push_notifications>['resend']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.push_notifications>['resend']['post']>[0]
      options?: Parameters<ReturnType<typeof client.push_notifications>['resend']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostPushNotificationsIdResendIndexMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.push_notifications(params).resend.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostPushNotificationsIdResendIndex<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.push_notifications>['resend']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.push_notifications>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.push_notifications>['resend']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.push_notifications>['resend']['post']>[0]
          options?: Parameters<ReturnType<typeof client.push_notifications>['resend']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostPushNotificationsIdResendIndexMutationOptions<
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

export function getRecurrencesIndexQueryKey(
  options?: Parameters<typeof client.recurrences.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['recurrences', '/recurrences/', keyArgs] as const
}

export function getRecurrencesIndexQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.recurrences.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.recurrences.get>>['error'], null>,
>(options?: Parameters<typeof client.recurrences.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.recurrences.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getRecurrencesIndexQueryKey>
  >({
    queryKey: getRecurrencesIndexQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.recurrences.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useRecurrencesIndex<
  TData = Extract<Awaited<ReturnType<typeof client.recurrences.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.recurrences.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.recurrences.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getRecurrencesIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.recurrences.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getRecurrencesIndexQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseRecurrencesIndex<
  TData = Extract<Awaited<ReturnType<typeof client.recurrences.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.recurrences.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.recurrences.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getRecurrencesIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.recurrences.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getRecurrencesIndexQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostRecurrencesIndexMutationKey() {
  return ['recurrences', '/recurrences/', 'POST'] as const
}

export function getPostRecurrencesIndexMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.recurrences.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.recurrences.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.recurrences.post>[0]
      options?: Parameters<typeof client.recurrences.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostRecurrencesIndexMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.recurrences.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostRecurrencesIndex<
  TError = Exclude<Awaited<ReturnType<typeof client.recurrences.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.recurrences.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.recurrences.post>[0]
          options?: Parameters<typeof client.recurrences.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostRecurrencesIndexMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getRecurrencesIdIndexQueryKey(params: Parameters<typeof client.recurrences>[0]) {
  return ['recurrences', '/recurrences/{id}/', params] as const
}

export function getRecurrencesIdIndexQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.recurrences>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.recurrences>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.recurrences>[0],
  options?: Parameters<ReturnType<typeof client.recurrences>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.recurrences>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getRecurrencesIdIndexQueryKey>
  >({
    queryKey: getRecurrencesIdIndexQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .recurrences(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useRecurrencesIdIndex<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.recurrences>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.recurrences>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.recurrences>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.recurrences>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getRecurrencesIdIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.recurrences>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getRecurrencesIdIndexQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseRecurrencesIdIndex<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.recurrences>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.recurrences>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.recurrences>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.recurrences>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getRecurrencesIdIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.recurrences>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getRecurrencesIdIndexQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPutRecurrencesIdIndexMutationKey() {
  return ['recurrences', '/recurrences/{id}/', 'PUT'] as const
}

export function getPutRecurrencesIdIndexMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.recurrences>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.recurrences>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.recurrences>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.recurrences>['put']>[0]
      options?: Parameters<ReturnType<typeof client.recurrences>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutRecurrencesIdIndexMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.recurrences(params).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutRecurrencesIdIndex<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.recurrences>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.recurrences>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.recurrences>['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.recurrences>['put']>[0]
          options?: Parameters<ReturnType<typeof client.recurrences>['put']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutRecurrencesIdIndexMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPatchRecurrencesIdIndexMutationKey() {
  return ['recurrences', '/recurrences/{id}/', 'PATCH'] as const
}

export function getPatchRecurrencesIdIndexMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.recurrences>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.recurrences>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.recurrences>['patch']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.recurrences>['patch']>[0]
      options?: Parameters<ReturnType<typeof client.recurrences>['patch']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchRecurrencesIdIndexMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.recurrences(params).patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchRecurrencesIdIndex<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.recurrences>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.recurrences>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.recurrences>['patch']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.recurrences>['patch']>[0]
          options?: Parameters<ReturnType<typeof client.recurrences>['patch']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPatchRecurrencesIdIndexMutationOptions<TError, TOnMutateResult>(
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

export function getPostRegisterIndexMutationKey() {
  return ['register', '/register/', 'POST'] as const
}

export function getPostRegisterIndexMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.register.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.register.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.register.post>[0]
      options?: Parameters<typeof client.register.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostRegisterIndexMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.register.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostRegisterIndex<
  TError = Exclude<Awaited<ReturnType<typeof client.register.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.register.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.register.post>[0]
          options?: Parameters<typeof client.register.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostRegisterIndexMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getReportsTasksStatesCountIndexQueryKey(
  options: Parameters<typeof client.reports.tasks.states_count.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['reports', '/reports/tasks/states_count/', keyArgs] as const
}

export function getReportsTasksStatesCountIndexQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.reports.tasks.states_count.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.reports.tasks.states_count.get>>['error'],
    null
  >,
>(options: Parameters<typeof client.reports.tasks.states_count.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.reports.tasks.states_count.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getReportsTasksStatesCountIndexQueryKey>
  >({
    queryKey: getReportsTasksStatesCountIndexQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.reports.tasks.states_count.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useReportsTasksStatesCountIndex<
  TData = Extract<
    Awaited<ReturnType<typeof client.reports.tasks.states_count.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.reports.tasks.states_count.get>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.reports.tasks.states_count.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getReportsTasksStatesCountIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.reports.tasks.states_count.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getReportsTasksStatesCountIndexQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseReportsTasksStatesCountIndex<
  TData = Extract<
    Awaited<ReturnType<typeof client.reports.tasks.states_count.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.reports.tasks.states_count.get>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.reports.tasks.states_count.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getReportsTasksStatesCountIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.reports.tasks.states_count.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getReportsTasksStatesCountIndexQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getReviewsIndexQueryKey(options?: Parameters<typeof client.reviews.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['reviews', '/reviews/', keyArgs] as const
}

export function getReviewsIndexQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.reviews.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.reviews.get>>['error'], null>,
>(options?: Parameters<typeof client.reviews.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.reviews.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getReviewsIndexQueryKey>
  >({
    queryKey: getReviewsIndexQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.reviews.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useReviewsIndex<
  TData = Extract<Awaited<ReturnType<typeof client.reviews.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.reviews.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.reviews.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getReviewsIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.reviews.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getReviewsIndexQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseReviewsIndex<
  TData = Extract<Awaited<ReturnType<typeof client.reviews.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.reviews.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.reviews.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getReviewsIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.reviews.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getReviewsIndexQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostReviewsIndexMutationKey() {
  return ['reviews', '/reviews/', 'POST'] as const
}

export function getPostReviewsIndexMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.reviews.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.reviews.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.reviews.post>[0]
      options?: Parameters<typeof client.reviews.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostReviewsIndexMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.reviews.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostReviewsIndex<
  TError = Exclude<Awaited<ReturnType<typeof client.reviews.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.reviews.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.reviews.post>[0]
          options?: Parameters<typeof client.reviews.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostReviewsIndexMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getReviewsIdIndexQueryKey(
  params: Parameters<typeof client.reviews>[0],
  options?: Parameters<ReturnType<typeof client.reviews>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['reviews', '/reviews/{id}/', params, keyArgs] as const
}

export function getReviewsIdIndexQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.reviews>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.reviews>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.reviews>[0],
  options?: Parameters<ReturnType<typeof client.reviews>['get']>[0],
) {
  return queryOptions<
    Extract<Awaited<ReturnType<ReturnType<typeof client.reviews>['get']>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getReviewsIdIndexQueryKey>
  >({
    queryKey: getReviewsIdIndexQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .reviews(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useReviewsIdIndex<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.reviews>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.reviews>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.reviews>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.reviews>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getReviewsIdIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.reviews>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getReviewsIdIndexQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseReviewsIdIndex<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.reviews>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.reviews>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.reviews>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.reviews>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getReviewsIdIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.reviews>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getReviewsIdIndexQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getRouteOptimizationsIndexQueryKey(
  options?: Parameters<typeof client.route_optimizations.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['route_optimizations', '/route_optimizations/', keyArgs] as const
}

export function getRouteOptimizationsIndexQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.route_optimizations.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.route_optimizations.get>>['error'], null>,
>(options?: Parameters<typeof client.route_optimizations.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.route_optimizations.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getRouteOptimizationsIndexQueryKey>
  >({
    queryKey: getRouteOptimizationsIndexQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.route_optimizations.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useRouteOptimizationsIndex<
  TData = Extract<
    Awaited<ReturnType<typeof client.route_optimizations.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.route_optimizations.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.route_optimizations.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getRouteOptimizationsIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.route_optimizations.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getRouteOptimizationsIndexQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseRouteOptimizationsIndex<
  TData = Extract<
    Awaited<ReturnType<typeof client.route_optimizations.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.route_optimizations.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.route_optimizations.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getRouteOptimizationsIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.route_optimizations.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getRouteOptimizationsIndexQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostRouteOptimizationsIndexMutationKey() {
  return ['route_optimizations', '/route_optimizations/', 'POST'] as const
}

export function getPostRouteOptimizationsIndexMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.route_optimizations.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.route_optimizations.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.route_optimizations.post>[0]
      options?: Parameters<typeof client.route_optimizations.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostRouteOptimizationsIndexMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.route_optimizations.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostRouteOptimizationsIndex<
  TError = Exclude<Awaited<ReturnType<typeof client.route_optimizations.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.route_optimizations.post>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<typeof client.route_optimizations.post>[0]
          options?: Parameters<typeof client.route_optimizations.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostRouteOptimizationsIndexMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getRouteOptimizationsIdIndexQueryKey(
  params: Parameters<typeof client.route_optimizations>[0],
  options?: Parameters<ReturnType<typeof client.route_optimizations>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['route_optimizations', '/route_optimizations/{id}/', params, keyArgs] as const
}

export function getRouteOptimizationsIdIndexQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.route_optimizations>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.route_optimizations>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.route_optimizations>[0],
  options?: Parameters<ReturnType<typeof client.route_optimizations>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.route_optimizations>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getRouteOptimizationsIdIndexQueryKey>
  >({
    queryKey: getRouteOptimizationsIdIndexQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .route_optimizations(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useRouteOptimizationsIdIndex<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.route_optimizations>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.route_optimizations>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.route_optimizations>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.route_optimizations>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getRouteOptimizationsIdIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.route_optimizations>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getRouteOptimizationsIdIndexQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseRouteOptimizationsIdIndex<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.route_optimizations>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.route_optimizations>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.route_optimizations>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.route_optimizations>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getRouteOptimizationsIdIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.route_optimizations>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getRouteOptimizationsIdIndexQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostRouteOptimizationsIdCommitIndexMutationKey() {
  return ['route_optimizations', '/route_optimizations/{id}/commit/', 'POST'] as const
}

export function getPostRouteOptimizationsIdCommitIndexMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.route_optimizations>['commit']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.route_optimizations>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.route_optimizations>['commit']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.route_optimizations>['commit']['post']>[0]
      options?: Parameters<ReturnType<typeof client.route_optimizations>['commit']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostRouteOptimizationsIdCommitIndexMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.route_optimizations(params).commit.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostRouteOptimizationsIdCommitIndex<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.route_optimizations>['commit']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.route_optimizations>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.route_optimizations>['commit']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.route_optimizations>['commit']['post']>[0]
          options?: Parameters<ReturnType<typeof client.route_optimizations>['commit']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostRouteOptimizationsIdCommitIndexMutationOptions<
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

export function getRouteOptimizationsIdResultsIndexQueryKey(
  params: Parameters<typeof client.route_optimizations>[0],
  options?: Parameters<ReturnType<typeof client.route_optimizations>['results']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['route_optimizations', '/route_optimizations/{id}/results/', params, keyArgs] as const
}

export function getRouteOptimizationsIdResultsIndexQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.route_optimizations>['results']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.route_optimizations>['results']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.route_optimizations>[0],
  options?: Parameters<ReturnType<typeof client.route_optimizations>['results']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.route_optimizations>['results']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getRouteOptimizationsIdResultsIndexQueryKey>
  >({
    queryKey: getRouteOptimizationsIdResultsIndexQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .route_optimizations(params)
        .results.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useRouteOptimizationsIdResultsIndex<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.route_optimizations>['results']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.route_optimizations>['results']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.route_optimizations>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.route_optimizations>['results']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getRouteOptimizationsIdResultsIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.route_optimizations>['results']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getRouteOptimizationsIdResultsIndexQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseRouteOptimizationsIdResultsIndex<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.route_optimizations>['results']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.route_optimizations>['results']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.route_optimizations>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.route_optimizations>['results']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getRouteOptimizationsIdResultsIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.route_optimizations>['results']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getRouteOptimizationsIdResultsIndexQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getRouteOptimizationsIdRoutesIndexQueryKey(
  params: Parameters<typeof client.route_optimizations>[0],
  options?: Parameters<ReturnType<typeof client.route_optimizations>['routes']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['route_optimizations', '/route_optimizations/{id}/routes/', params, keyArgs] as const
}

export function getRouteOptimizationsIdRoutesIndexQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.route_optimizations>['routes']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.route_optimizations>['routes']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.route_optimizations>[0],
  options?: Parameters<ReturnType<typeof client.route_optimizations>['routes']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.route_optimizations>['routes']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getRouteOptimizationsIdRoutesIndexQueryKey>
  >({
    queryKey: getRouteOptimizationsIdRoutesIndexQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .route_optimizations(params)
        .routes.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useRouteOptimizationsIdRoutesIndex<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.route_optimizations>['routes']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.route_optimizations>['routes']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.route_optimizations>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.route_optimizations>['routes']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getRouteOptimizationsIdRoutesIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.route_optimizations>['routes']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getRouteOptimizationsIdRoutesIndexQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseRouteOptimizationsIdRoutesIndex<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.route_optimizations>['routes']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.route_optimizations>['routes']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.route_optimizations>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.route_optimizations>['routes']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getRouteOptimizationsIdRoutesIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.route_optimizations>['routes']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getRouteOptimizationsIdRoutesIndexQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostRouteOptimizationsIdRoutesIndexMutationKey() {
  return ['route_optimizations', '/route_optimizations/{id}/routes/', 'POST'] as const
}

export function getPostRouteOptimizationsIdRoutesIndexMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.route_optimizations>['routes']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.route_optimizations>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.route_optimizations>['routes']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.route_optimizations>['routes']['post']>[0]
      options?: Parameters<ReturnType<typeof client.route_optimizations>['routes']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostRouteOptimizationsIdRoutesIndexMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.route_optimizations(params).routes.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostRouteOptimizationsIdRoutesIndex<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.route_optimizations>['routes']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.route_optimizations>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.route_optimizations>['routes']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.route_optimizations>['routes']['post']>[0]
          options?: Parameters<ReturnType<typeof client.route_optimizations>['routes']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostRouteOptimizationsIdRoutesIndexMutationOptions<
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

export function getPostRouteOptimizationsIdScheduleIndexMutationKey() {
  return ['route_optimizations', '/route_optimizations/{id}/schedule/', 'POST'] as const
}

export function getPostRouteOptimizationsIdScheduleIndexMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.route_optimizations>['schedule']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.route_optimizations>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.route_optimizations>['schedule']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.route_optimizations>['schedule']['post']>[0]
      options?: Parameters<ReturnType<typeof client.route_optimizations>['schedule']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostRouteOptimizationsIdScheduleIndexMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.route_optimizations(params).schedule.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostRouteOptimizationsIdScheduleIndex<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.route_optimizations>['schedule']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.route_optimizations>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.route_optimizations>['schedule']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.route_optimizations>['schedule']['post']>[0]
          options?: Parameters<ReturnType<typeof client.route_optimizations>['schedule']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostRouteOptimizationsIdScheduleIndexMutationOptions<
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

export function getRoutesIndexQueryKey(options?: Parameters<typeof client.routes.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['routes', '/routes/', keyArgs] as const
}

export function getRoutesIndexQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.routes.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.routes.get>>['error'], null>,
>(options?: Parameters<typeof client.routes.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.routes.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getRoutesIndexQueryKey>
  >({
    queryKey: getRoutesIndexQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.routes.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useRoutesIndex<
  TData = Extract<Awaited<ReturnType<typeof client.routes.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.routes.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.routes.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getRoutesIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.routes.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getRoutesIndexQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseRoutesIndex<
  TData = Extract<Awaited<ReturnType<typeof client.routes.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.routes.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.routes.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getRoutesIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.routes.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getRoutesIndexQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostRoutesIndexMutationKey() {
  return ['routes', '/routes/', 'POST'] as const
}

export function getPostRoutesIndexMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.routes.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.routes.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.routes.post>[0]
      options?: Parameters<typeof client.routes.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostRoutesIndexMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.routes.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostRoutesIndex<
  TError = Exclude<Awaited<ReturnType<typeof client.routes.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.routes.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.routes.post>[0]
          options?: Parameters<typeof client.routes.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostRoutesIndexMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getRoutesIdIndexQueryKey(params: Parameters<typeof client.routes>[0]) {
  return ['routes', '/routes/{id}/', params] as const
}

export function getRoutesIdIndexQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.routes>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.routes>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.routes>[0],
  options?: Parameters<ReturnType<typeof client.routes>['get']>[0],
) {
  return queryOptions<
    Extract<Awaited<ReturnType<ReturnType<typeof client.routes>['get']>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getRoutesIdIndexQueryKey>
  >({
    queryKey: getRoutesIdIndexQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .routes(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useRoutesIdIndex<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.routes>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.routes>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.routes>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.routes>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getRoutesIdIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.routes>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getRoutesIdIndexQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseRoutesIdIndex<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.routes>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.routes>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.routes>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.routes>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getRoutesIdIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.routes>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getRoutesIdIndexQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPutRoutesIdIndexMutationKey() {
  return ['routes', '/routes/{id}/', 'PUT'] as const
}

export function getPutRoutesIdIndexMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.routes>['put']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.routes>[0]) {
  return mutationOptions<
    Extract<Awaited<ReturnType<ReturnType<typeof client.routes>['put']>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.routes>['put']>[0]
      options?: Parameters<ReturnType<typeof client.routes>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutRoutesIdIndexMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.routes(params).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutRoutesIdIndex<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.routes>['put']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.routes>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.routes>['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.routes>['put']>[0]
          options?: Parameters<ReturnType<typeof client.routes>['put']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutRoutesIdIndexMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDeleteRoutesIdIndexMutationKey() {
  return ['routes', '/routes/{id}/', 'DELETE'] as const
}

export function getDeleteRoutesIdIndexMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.routes>['delete']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.routes>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.routes>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.routes>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.routes>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteRoutesIdIndexMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.routes(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteRoutesIdIndex<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.routes>['delete']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.routes>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.routes>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.routes>['delete']>[0]
          options?: Parameters<ReturnType<typeof client.routes>['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteRoutesIdIndexMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPatchRoutesIdIndexMutationKey() {
  return ['routes', '/routes/{id}/', 'PATCH'] as const
}

export function getPatchRoutesIdIndexMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.routes>['patch']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.routes>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.routes>['patch']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.routes>['patch']>[0]
      options?: Parameters<ReturnType<typeof client.routes>['patch']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchRoutesIdIndexMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.routes(params).patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchRoutesIdIndex<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.routes>['patch']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.routes>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.routes>['patch']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.routes>['patch']>[0]
          options?: Parameters<ReturnType<typeof client.routes>['patch']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPatchRoutesIdIndexMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getScenesDashboardIndexQueryKey(
  options?: Parameters<typeof client.scenes.dashboard.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['scenes', '/scenes/dashboard/', keyArgs] as const
}

export function getScenesDashboardIndexQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.scenes.dashboard.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.scenes.dashboard.get>>['error'], null>,
>(options?: Parameters<typeof client.scenes.dashboard.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.scenes.dashboard.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getScenesDashboardIndexQueryKey>
  >({
    queryKey: getScenesDashboardIndexQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.scenes.dashboard.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useScenesDashboardIndex<
  TData = Extract<Awaited<ReturnType<typeof client.scenes.dashboard.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.scenes.dashboard.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.scenes.dashboard.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getScenesDashboardIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.scenes.dashboard.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getScenesDashboardIndexQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseScenesDashboardIndex<
  TData = Extract<Awaited<ReturnType<typeof client.scenes.dashboard.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.scenes.dashboard.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.scenes.dashboard.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getScenesDashboardIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.scenes.dashboard.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getScenesDashboardIndexQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getScenesOrderListIndexQueryKey(
  options?: Parameters<typeof client.scenes.order_list.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['scenes', '/scenes/order_list/', keyArgs] as const
}

export function getScenesOrderListIndexQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.scenes.order_list.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.scenes.order_list.get>>['error'], null>,
>(options?: Parameters<typeof client.scenes.order_list.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.scenes.order_list.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getScenesOrderListIndexQueryKey>
  >({
    queryKey: getScenesOrderListIndexQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.scenes.order_list.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useScenesOrderListIndex<
  TData = Extract<
    Awaited<ReturnType<typeof client.scenes.order_list.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.scenes.order_list.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.scenes.order_list.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getScenesOrderListIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.scenes.order_list.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getScenesOrderListIndexQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseScenesOrderListIndex<
  TData = Extract<
    Awaited<ReturnType<typeof client.scenes.order_list.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.scenes.order_list.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.scenes.order_list.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getScenesOrderListIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.scenes.order_list.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getScenesOrderListIndexQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getScenesRecurrenceListIndexQueryKey(
  options?: Parameters<typeof client.scenes.recurrence_list.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['scenes', '/scenes/recurrence_list/', keyArgs] as const
}

export function getScenesRecurrenceListIndexQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.scenes.recurrence_list.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.scenes.recurrence_list.get>>['error'], null>,
>(options?: Parameters<typeof client.scenes.recurrence_list.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.scenes.recurrence_list.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getScenesRecurrenceListIndexQueryKey>
  >({
    queryKey: getScenesRecurrenceListIndexQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.scenes.recurrence_list.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useScenesRecurrenceListIndex<
  TData = Extract<
    Awaited<ReturnType<typeof client.scenes.recurrence_list.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.scenes.recurrence_list.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.scenes.recurrence_list.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getScenesRecurrenceListIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.scenes.recurrence_list.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getScenesRecurrenceListIndexQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseScenesRecurrenceListIndex<
  TData = Extract<
    Awaited<ReturnType<typeof client.scenes.recurrence_list.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.scenes.recurrence_list.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.scenes.recurrence_list.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getScenesRecurrenceListIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.scenes.recurrence_list.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getScenesRecurrenceListIndexQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getScenesTaskListIndexQueryKey(
  options?: Parameters<typeof client.scenes.task_list.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['scenes', '/scenes/task_list/', keyArgs] as const
}

export function getScenesTaskListIndexQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.scenes.task_list.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.scenes.task_list.get>>['error'], null>,
>(options?: Parameters<typeof client.scenes.task_list.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.scenes.task_list.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getScenesTaskListIndexQueryKey>
  >({
    queryKey: getScenesTaskListIndexQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.scenes.task_list.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useScenesTaskListIndex<
  TData = Extract<Awaited<ReturnType<typeof client.scenes.task_list.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.scenes.task_list.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.scenes.task_list.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getScenesTaskListIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.scenes.task_list.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getScenesTaskListIndexQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseScenesTaskListIndex<
  TData = Extract<Awaited<ReturnType<typeof client.scenes.task_list.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.scenes.task_list.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.scenes.task_list.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getScenesTaskListIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.scenes.task_list.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getScenesTaskListIndexQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getSignaturesIndexQueryKey(options?: Parameters<typeof client.signatures.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['signatures', '/signatures/', keyArgs] as const
}

export function getSignaturesIndexQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.signatures.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.signatures.get>>['error'], null>,
>(options?: Parameters<typeof client.signatures.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.signatures.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getSignaturesIndexQueryKey>
  >({
    queryKey: getSignaturesIndexQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.signatures.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useSignaturesIndex<
  TData = Extract<Awaited<ReturnType<typeof client.signatures.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.signatures.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.signatures.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getSignaturesIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.signatures.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getSignaturesIndexQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseSignaturesIndex<
  TData = Extract<Awaited<ReturnType<typeof client.signatures.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.signatures.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.signatures.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getSignaturesIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.signatures.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getSignaturesIndexQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostSignaturesIndexMutationKey() {
  return ['signatures', '/signatures/', 'POST'] as const
}

export function getPostSignaturesIndexMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.signatures.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.signatures.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.signatures.post>[0]
      options?: Parameters<typeof client.signatures.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostSignaturesIndexMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.signatures.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostSignaturesIndex<
  TError = Exclude<Awaited<ReturnType<typeof client.signatures.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.signatures.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.signatures.post>[0]
          options?: Parameters<typeof client.signatures.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostSignaturesIndexMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostSignaturesBatchDeleteIndexMutationKey() {
  return ['signatures', '/signatures/batch_delete/', 'POST'] as const
}

export function getPostSignaturesBatchDeleteIndexMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.signatures.batch_delete.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.signatures.batch_delete.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.signatures.batch_delete.post>[0]
      options?: Parameters<typeof client.signatures.batch_delete.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostSignaturesBatchDeleteIndexMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.signatures.batch_delete.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostSignaturesBatchDeleteIndex<
  TError = Exclude<Awaited<ReturnType<typeof client.signatures.batch_delete.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.signatures.batch_delete.post>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<typeof client.signatures.batch_delete.post>[0]
          options?: Parameters<typeof client.signatures.batch_delete.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostSignaturesBatchDeleteIndexMutationOptions<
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

export function getSignaturesIdIndexQueryKey(
  params: Parameters<typeof client.signatures>[0],
  options?: Parameters<ReturnType<typeof client.signatures>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['signatures', '/signatures/{id}/', params, keyArgs] as const
}

export function getSignaturesIdIndexQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.signatures>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.signatures>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.signatures>[0],
  options?: Parameters<ReturnType<typeof client.signatures>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.signatures>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getSignaturesIdIndexQueryKey>
  >({
    queryKey: getSignaturesIdIndexQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .signatures(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useSignaturesIdIndex<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.signatures>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.signatures>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.signatures>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.signatures>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getSignaturesIdIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.signatures>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getSignaturesIdIndexQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseSignaturesIdIndex<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.signatures>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.signatures>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.signatures>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.signatures>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getSignaturesIdIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.signatures>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getSignaturesIdIndexQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getDeleteSignaturesIdIndexMutationKey() {
  return ['signatures', '/signatures/{id}/', 'DELETE'] as const
}

export function getDeleteSignaturesIdIndexMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.signatures>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.signatures>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.signatures>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.signatures>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.signatures>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteSignaturesIdIndexMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.signatures(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteSignaturesIdIndex<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.signatures>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.signatures>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.signatures>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.signatures>['delete']>[0]
          options?: Parameters<ReturnType<typeof client.signatures>['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteSignaturesIdIndexMutationOptions<TError, TOnMutateResult>(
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

export function getSmsIndexQueryKey(options?: Parameters<typeof client.sms.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['sms', '/sms/', keyArgs] as const
}

export function getSmsIndexQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.sms.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.sms.get>>['error'], null>,
>(options?: Parameters<typeof client.sms.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.sms.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getSmsIndexQueryKey>
  >({
    queryKey: getSmsIndexQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.sms.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useSmsIndex<
  TData = Extract<Awaited<ReturnType<typeof client.sms.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.sms.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.sms.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getSmsIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.sms.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getSmsIndexQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseSmsIndex<
  TData = Extract<Awaited<ReturnType<typeof client.sms.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.sms.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.sms.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getSmsIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.sms.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getSmsIndexQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostSmsIndexMutationKey() {
  return ['sms', '/sms/', 'POST'] as const
}

export function getPostSmsIndexMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.sms.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.sms.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.sms.post>[0]
      options?: Parameters<typeof client.sms.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostSmsIndexMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.sms.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostSmsIndex<
  TError = Exclude<Awaited<ReturnType<typeof client.sms.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.sms.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.sms.post>[0]
          options?: Parameters<typeof client.sms.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostSmsIndexMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getSmsIdIndexQueryKey(
  params: Parameters<typeof client.sms>[0],
  options?: Parameters<ReturnType<typeof client.sms>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['sms', '/sms/{id}/', params, keyArgs] as const
}

export function getSmsIdIndexQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.sms>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.sms>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.sms>[0],
  options?: Parameters<ReturnType<typeof client.sms>['get']>[0],
) {
  return queryOptions<
    Extract<Awaited<ReturnType<ReturnType<typeof client.sms>['get']>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getSmsIdIndexQueryKey>
  >({
    queryKey: getSmsIdIndexQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .sms(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useSmsIdIndex<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.sms>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.sms>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.sms>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<ReturnType<typeof client.sms>['get']>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getSmsIdIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.sms>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getSmsIdIndexQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseSmsIdIndex<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.sms>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.sms>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.sms>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<ReturnType<typeof client.sms>['get']>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getSmsIdIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.sms>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getSmsIdIndexQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPutSmsIdIndexMutationKey() {
  return ['sms', '/sms/{id}/', 'PUT'] as const
}

export function getPutSmsIdIndexMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.sms>['put']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.sms>[0]) {
  return mutationOptions<
    Extract<Awaited<ReturnType<ReturnType<typeof client.sms>['put']>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.sms>['put']>[0]
      options?: Parameters<ReturnType<typeof client.sms>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutSmsIdIndexMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.sms(params).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutSmsIdIndex<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.sms>['put']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.sms>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<ReturnType<typeof client.sms>['put']>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.sms>['put']>[0]
          options?: Parameters<ReturnType<typeof client.sms>['put']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutSmsIdIndexMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDeleteSmsIdIndexMutationKey() {
  return ['sms', '/sms/{id}/', 'DELETE'] as const
}

export function getDeleteSmsIdIndexMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.sms>['delete']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.sms>[0]) {
  return mutationOptions<
    Extract<Awaited<ReturnType<ReturnType<typeof client.sms>['delete']>>, { error: null }>['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.sms>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.sms>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteSmsIdIndexMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.sms(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteSmsIdIndex<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.sms>['delete']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.sms>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.sms>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.sms>['delete']>[0]
          options?: Parameters<ReturnType<typeof client.sms>['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteSmsIdIndexMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPatchSmsIdIndexMutationKey() {
  return ['sms', '/sms/{id}/', 'PATCH'] as const
}

export function getPatchSmsIdIndexMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.sms>['patch']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.sms>[0]) {
  return mutationOptions<
    Extract<Awaited<ReturnType<ReturnType<typeof client.sms>['patch']>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.sms>['patch']>[0]
      options?: Parameters<ReturnType<typeof client.sms>['patch']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchSmsIdIndexMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.sms(params).patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchSmsIdIndex<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.sms>['patch']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.sms>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.sms>['patch']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.sms>['patch']>[0]
          options?: Parameters<ReturnType<typeof client.sms>['patch']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPatchSmsIdIndexMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostSmsIdResendIndexMutationKey() {
  return ['sms', '/sms/{id}/resend/', 'POST'] as const
}

export function getPostSmsIdResendIndexMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.sms>['resend']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.sms>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.sms>['resend']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.sms>['resend']['post']>[0]
      options?: Parameters<ReturnType<typeof client.sms>['resend']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostSmsIdResendIndexMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.sms(params).resend.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostSmsIdResendIndex<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.sms>['resend']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.sms>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.sms>['resend']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.sms>['resend']['post']>[0]
          options?: Parameters<ReturnType<typeof client.sms>['resend']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostSmsIdResendIndexMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getTaskAddressFeaturesIndexQueryKey(
  options?: Parameters<typeof client.task_address_features.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['task_address_features', '/task_address_features/', keyArgs] as const
}

export function getTaskAddressFeaturesIndexQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.task_address_features.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.task_address_features.get>>['error'], null>,
>(options?: Parameters<typeof client.task_address_features.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.task_address_features.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getTaskAddressFeaturesIndexQueryKey>
  >({
    queryKey: getTaskAddressFeaturesIndexQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.task_address_features.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useTaskAddressFeaturesIndex<
  TData = Extract<
    Awaited<ReturnType<typeof client.task_address_features.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.task_address_features.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.task_address_features.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getTaskAddressFeaturesIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.task_address_features.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getTaskAddressFeaturesIndexQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseTaskAddressFeaturesIndex<
  TData = Extract<
    Awaited<ReturnType<typeof client.task_address_features.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.task_address_features.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.task_address_features.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getTaskAddressFeaturesIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.task_address_features.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getTaskAddressFeaturesIndexQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getTaskAddressFeaturesIdIndexQueryKey(
  params: Parameters<typeof client.task_address_features>[0],
  options?: Parameters<ReturnType<typeof client.task_address_features>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['task_address_features', '/task_address_features/{id}/', params, keyArgs] as const
}

export function getTaskAddressFeaturesIdIndexQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.task_address_features>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.task_address_features>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.task_address_features>[0],
  options?: Parameters<ReturnType<typeof client.task_address_features>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.task_address_features>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getTaskAddressFeaturesIdIndexQueryKey>
  >({
    queryKey: getTaskAddressFeaturesIdIndexQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .task_address_features(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useTaskAddressFeaturesIdIndex<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.task_address_features>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.task_address_features>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.task_address_features>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.task_address_features>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getTaskAddressFeaturesIdIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.task_address_features>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getTaskAddressFeaturesIdIndexQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseTaskAddressFeaturesIdIndex<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.task_address_features>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.task_address_features>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.task_address_features>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.task_address_features>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getTaskAddressFeaturesIdIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.task_address_features>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getTaskAddressFeaturesIdIndexQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getTaskCommandsIndexQueryKey(
  options?: Parameters<typeof client.task_commands.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['task_commands', '/task_commands/', keyArgs] as const
}

export function getTaskCommandsIndexQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.task_commands.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.task_commands.get>>['error'], null>,
>(options?: Parameters<typeof client.task_commands.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.task_commands.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getTaskCommandsIndexQueryKey>
  >({
    queryKey: getTaskCommandsIndexQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.task_commands.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useTaskCommandsIndex<
  TData = Extract<Awaited<ReturnType<typeof client.task_commands.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.task_commands.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.task_commands.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getTaskCommandsIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.task_commands.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getTaskCommandsIndexQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseTaskCommandsIndex<
  TData = Extract<Awaited<ReturnType<typeof client.task_commands.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.task_commands.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.task_commands.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getTaskCommandsIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.task_commands.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getTaskCommandsIndexQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostTaskCommandsIndexMutationKey() {
  return ['task_commands', '/task_commands/', 'POST'] as const
}

export function getPostTaskCommandsIndexMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.task_commands.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.task_commands.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.task_commands.post>[0]
      options?: Parameters<typeof client.task_commands.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostTaskCommandsIndexMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.task_commands.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostTaskCommandsIndex<
  TError = Exclude<Awaited<ReturnType<typeof client.task_commands.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.task_commands.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.task_commands.post>[0]
          options?: Parameters<typeof client.task_commands.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostTaskCommandsIndexMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getTaskCommandsIdIndexQueryKey(
  params: Parameters<typeof client.task_commands>[0],
  options?: Parameters<ReturnType<typeof client.task_commands>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['task_commands', '/task_commands/{id}/', params, keyArgs] as const
}

export function getTaskCommandsIdIndexQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.task_commands>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.task_commands>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.task_commands>[0],
  options?: Parameters<ReturnType<typeof client.task_commands>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.task_commands>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getTaskCommandsIdIndexQueryKey>
  >({
    queryKey: getTaskCommandsIdIndexQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .task_commands(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useTaskCommandsIdIndex<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.task_commands>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.task_commands>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.task_commands>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.task_commands>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getTaskCommandsIdIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.task_commands>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getTaskCommandsIdIndexQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseTaskCommandsIdIndex<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.task_commands>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.task_commands>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.task_commands>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.task_commands>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getTaskCommandsIdIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.task_commands>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getTaskCommandsIdIndexQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPutTaskCommandsIdIndexMutationKey() {
  return ['task_commands', '/task_commands/{id}/', 'PUT'] as const
}

export function getPutTaskCommandsIdIndexMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.task_commands>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.task_commands>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.task_commands>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.task_commands>['put']>[0]
      options?: Parameters<ReturnType<typeof client.task_commands>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutTaskCommandsIdIndexMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.task_commands(params).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutTaskCommandsIdIndex<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.task_commands>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.task_commands>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.task_commands>['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.task_commands>['put']>[0]
          options?: Parameters<ReturnType<typeof client.task_commands>['put']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutTaskCommandsIdIndexMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getTaskEventTracksIndexQueryKey(
  options?: Parameters<typeof client.task_event_tracks.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['task_event_tracks', '/task_event_tracks/', keyArgs] as const
}

export function getTaskEventTracksIndexQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.task_event_tracks.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.task_event_tracks.get>>['error'], null>,
>(options?: Parameters<typeof client.task_event_tracks.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.task_event_tracks.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getTaskEventTracksIndexQueryKey>
  >({
    queryKey: getTaskEventTracksIndexQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.task_event_tracks.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useTaskEventTracksIndex<
  TData = Extract<
    Awaited<ReturnType<typeof client.task_event_tracks.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.task_event_tracks.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.task_event_tracks.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getTaskEventTracksIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.task_event_tracks.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getTaskEventTracksIndexQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseTaskEventTracksIndex<
  TData = Extract<
    Awaited<ReturnType<typeof client.task_event_tracks.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.task_event_tracks.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.task_event_tracks.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getTaskEventTracksIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.task_event_tracks.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getTaskEventTracksIndexQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getTaskEventTracksIdIndexQueryKey(
  params: Parameters<typeof client.task_event_tracks>[0],
  options?: Parameters<ReturnType<typeof client.task_event_tracks>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['task_event_tracks', '/task_event_tracks/{id}/', params, keyArgs] as const
}

export function getTaskEventTracksIdIndexQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.task_event_tracks>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.task_event_tracks>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.task_event_tracks>[0],
  options?: Parameters<ReturnType<typeof client.task_event_tracks>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.task_event_tracks>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getTaskEventTracksIdIndexQueryKey>
  >({
    queryKey: getTaskEventTracksIdIndexQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .task_event_tracks(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useTaskEventTracksIdIndex<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.task_event_tracks>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.task_event_tracks>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.task_event_tracks>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.task_event_tracks>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getTaskEventTracksIdIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.task_event_tracks>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getTaskEventTracksIdIndexQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseTaskEventTracksIdIndex<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.task_event_tracks>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.task_event_tracks>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.task_event_tracks>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.task_event_tracks>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getTaskEventTracksIdIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.task_event_tracks>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getTaskEventTracksIdIndexQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getTaskEventsIndexQueryKey(options?: Parameters<typeof client.task_events.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['task_events', '/task_events/', keyArgs] as const
}

export function getTaskEventsIndexQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.task_events.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.task_events.get>>['error'], null>,
>(options?: Parameters<typeof client.task_events.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.task_events.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getTaskEventsIndexQueryKey>
  >({
    queryKey: getTaskEventsIndexQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.task_events.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useTaskEventsIndex<
  TData = Extract<Awaited<ReturnType<typeof client.task_events.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.task_events.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.task_events.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getTaskEventsIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.task_events.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getTaskEventsIndexQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseTaskEventsIndex<
  TData = Extract<Awaited<ReturnType<typeof client.task_events.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.task_events.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.task_events.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getTaskEventsIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.task_events.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getTaskEventsIndexQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getTaskEventsIdIndexQueryKey(
  params: Parameters<typeof client.task_events>[0],
  options?: Parameters<ReturnType<typeof client.task_events>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['task_events', '/task_events/{id}/', params, keyArgs] as const
}

export function getTaskEventsIdIndexQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.task_events>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.task_events>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.task_events>[0],
  options?: Parameters<ReturnType<typeof client.task_events>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.task_events>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getTaskEventsIdIndexQueryKey>
  >({
    queryKey: getTaskEventsIdIndexQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .task_events(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useTaskEventsIdIndex<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.task_events>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.task_events>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.task_events>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.task_events>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getTaskEventsIdIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.task_events>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getTaskEventsIdIndexQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseTaskEventsIdIndex<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.task_events>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.task_events>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.task_events>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.task_events>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getTaskEventsIdIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.task_events>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getTaskEventsIdIndexQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getTaskExportsIndexQueryKey(
  options?: Parameters<typeof client.task_exports.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['task_exports', '/task_exports/', keyArgs] as const
}

export function getTaskExportsIndexQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.task_exports.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.task_exports.get>>['error'], null>,
>(options?: Parameters<typeof client.task_exports.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.task_exports.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getTaskExportsIndexQueryKey>
  >({
    queryKey: getTaskExportsIndexQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.task_exports.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useTaskExportsIndex<
  TData = Extract<Awaited<ReturnType<typeof client.task_exports.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.task_exports.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.task_exports.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getTaskExportsIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.task_exports.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getTaskExportsIndexQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseTaskExportsIndex<
  TData = Extract<Awaited<ReturnType<typeof client.task_exports.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.task_exports.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.task_exports.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getTaskExportsIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.task_exports.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getTaskExportsIndexQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getTaskFormsIndexQueryKey(options?: Parameters<typeof client.task_forms.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['task_forms', '/task_forms/', keyArgs] as const
}

export function getTaskFormsIndexQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.task_forms.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.task_forms.get>>['error'], null>,
>(options?: Parameters<typeof client.task_forms.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.task_forms.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getTaskFormsIndexQueryKey>
  >({
    queryKey: getTaskFormsIndexQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.task_forms.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useTaskFormsIndex<
  TData = Extract<Awaited<ReturnType<typeof client.task_forms.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.task_forms.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.task_forms.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getTaskFormsIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.task_forms.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getTaskFormsIndexQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseTaskFormsIndex<
  TData = Extract<Awaited<ReturnType<typeof client.task_forms.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.task_forms.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.task_forms.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getTaskFormsIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.task_forms.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getTaskFormsIndexQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostTaskFormsIndexMutationKey() {
  return ['task_forms', '/task_forms/', 'POST'] as const
}

export function getPostTaskFormsIndexMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.task_forms.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.task_forms.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.task_forms.post>[0]
      options?: Parameters<typeof client.task_forms.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostTaskFormsIndexMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.task_forms.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostTaskFormsIndex<
  TError = Exclude<Awaited<ReturnType<typeof client.task_forms.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.task_forms.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.task_forms.post>[0]
          options?: Parameters<typeof client.task_forms.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostTaskFormsIndexMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getTaskFormsIdIndexQueryKey(
  params: Parameters<typeof client.task_forms>[0],
  options?: Parameters<ReturnType<typeof client.task_forms>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['task_forms', '/task_forms/{id}/', params, keyArgs] as const
}

export function getTaskFormsIdIndexQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.task_forms>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.task_forms>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.task_forms>[0],
  options?: Parameters<ReturnType<typeof client.task_forms>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.task_forms>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getTaskFormsIdIndexQueryKey>
  >({
    queryKey: getTaskFormsIdIndexQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .task_forms(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useTaskFormsIdIndex<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.task_forms>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.task_forms>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.task_forms>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.task_forms>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getTaskFormsIdIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.task_forms>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getTaskFormsIdIndexQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseTaskFormsIdIndex<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.task_forms>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.task_forms>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.task_forms>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.task_forms>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getTaskFormsIdIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.task_forms>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getTaskFormsIdIndexQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPutTaskFormsIdIndexMutationKey() {
  return ['task_forms', '/task_forms/{id}/', 'PUT'] as const
}

export function getPutTaskFormsIdIndexMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.task_forms>['put']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.task_forms>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.task_forms>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.task_forms>['put']>[0]
      options?: Parameters<ReturnType<typeof client.task_forms>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutTaskFormsIdIndexMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.task_forms(params).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutTaskFormsIdIndex<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.task_forms>['put']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.task_forms>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.task_forms>['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.task_forms>['put']>[0]
          options?: Parameters<ReturnType<typeof client.task_forms>['put']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutTaskFormsIdIndexMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDeleteTaskFormsIdIndexMutationKey() {
  return ['task_forms', '/task_forms/{id}/', 'DELETE'] as const
}

export function getDeleteTaskFormsIdIndexMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.task_forms>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.task_forms>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.task_forms>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.task_forms>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.task_forms>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteTaskFormsIdIndexMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.task_forms(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteTaskFormsIdIndex<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.task_forms>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.task_forms>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.task_forms>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.task_forms>['delete']>[0]
          options?: Parameters<ReturnType<typeof client.task_forms>['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteTaskFormsIdIndexMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPatchTaskFormsIdIndexMutationKey() {
  return ['task_forms', '/task_forms/{id}/', 'PATCH'] as const
}

export function getPatchTaskFormsIdIndexMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.task_forms>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.task_forms>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.task_forms>['patch']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.task_forms>['patch']>[0]
      options?: Parameters<ReturnType<typeof client.task_forms>['patch']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchTaskFormsIdIndexMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.task_forms(params).patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchTaskFormsIdIndex<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.task_forms>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.task_forms>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.task_forms>['patch']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.task_forms>['patch']>[0]
          options?: Parameters<ReturnType<typeof client.task_forms>['patch']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPatchTaskFormsIdIndexMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getTaskImportIndexQueryKey(options?: Parameters<typeof client.task_import.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['task_import', '/task_import/', keyArgs] as const
}

export function getTaskImportIndexQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.task_import.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.task_import.get>>['error'], null>,
>(options?: Parameters<typeof client.task_import.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.task_import.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getTaskImportIndexQueryKey>
  >({
    queryKey: getTaskImportIndexQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.task_import.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useTaskImportIndex<
  TData = Extract<Awaited<ReturnType<typeof client.task_import.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.task_import.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.task_import.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getTaskImportIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.task_import.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getTaskImportIndexQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseTaskImportIndex<
  TData = Extract<Awaited<ReturnType<typeof client.task_import.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.task_import.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.task_import.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getTaskImportIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.task_import.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getTaskImportIndexQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostTaskImportIndexMutationKey() {
  return ['task_import', '/task_import/', 'POST'] as const
}

export function getPostTaskImportIndexMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.task_import.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.task_import.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.task_import.post>[0]
      options?: Parameters<typeof client.task_import.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostTaskImportIndexMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.task_import.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostTaskImportIndex<
  TError = Exclude<Awaited<ReturnType<typeof client.task_import.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.task_import.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.task_import.post>[0]
          options?: Parameters<typeof client.task_import.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostTaskImportIndexMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getTaskImportIdIndexQueryKey(
  params: Parameters<typeof client.task_import>[0],
  options?: Parameters<ReturnType<typeof client.task_import>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['task_import', '/task_import/{id}/', params, keyArgs] as const
}

export function getTaskImportIdIndexQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.task_import>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.task_import>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.task_import>[0],
  options?: Parameters<ReturnType<typeof client.task_import>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.task_import>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getTaskImportIdIndexQueryKey>
  >({
    queryKey: getTaskImportIdIndexQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .task_import(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useTaskImportIdIndex<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.task_import>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.task_import>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.task_import>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.task_import>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getTaskImportIdIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.task_import>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getTaskImportIdIndexQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseTaskImportIdIndex<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.task_import>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.task_import>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.task_import>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.task_import>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getTaskImportIdIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.task_import>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getTaskImportIdIndexQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getTaskImportMappingIndexQueryKey(
  options?: Parameters<typeof client.task_import_mapping.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['task_import_mapping', '/task_import_mapping/', keyArgs] as const
}

export function getTaskImportMappingIndexQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.task_import_mapping.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.task_import_mapping.get>>['error'], null>,
>(options?: Parameters<typeof client.task_import_mapping.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.task_import_mapping.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getTaskImportMappingIndexQueryKey>
  >({
    queryKey: getTaskImportMappingIndexQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.task_import_mapping.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useTaskImportMappingIndex<
  TData = Extract<
    Awaited<ReturnType<typeof client.task_import_mapping.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.task_import_mapping.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.task_import_mapping.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getTaskImportMappingIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.task_import_mapping.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getTaskImportMappingIndexQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseTaskImportMappingIndex<
  TData = Extract<
    Awaited<ReturnType<typeof client.task_import_mapping.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.task_import_mapping.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.task_import_mapping.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getTaskImportMappingIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.task_import_mapping.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getTaskImportMappingIndexQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostTaskImportMappingIndexMutationKey() {
  return ['task_import_mapping', '/task_import_mapping/', 'POST'] as const
}

export function getPostTaskImportMappingIndexMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.task_import_mapping.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.task_import_mapping.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.task_import_mapping.post>[0]
      options?: Parameters<typeof client.task_import_mapping.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostTaskImportMappingIndexMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.task_import_mapping.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostTaskImportMappingIndex<
  TError = Exclude<Awaited<ReturnType<typeof client.task_import_mapping.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.task_import_mapping.post>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<typeof client.task_import_mapping.post>[0]
          options?: Parameters<typeof client.task_import_mapping.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostTaskImportMappingIndexMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getTaskImportMappingIdIndexQueryKey(
  params: Parameters<typeof client.task_import_mapping>[0],
  options?: Parameters<ReturnType<typeof client.task_import_mapping>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['task_import_mapping', '/task_import_mapping/{id}/', params, keyArgs] as const
}

export function getTaskImportMappingIdIndexQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.task_import_mapping>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.task_import_mapping>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.task_import_mapping>[0],
  options?: Parameters<ReturnType<typeof client.task_import_mapping>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.task_import_mapping>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getTaskImportMappingIdIndexQueryKey>
  >({
    queryKey: getTaskImportMappingIdIndexQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .task_import_mapping(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useTaskImportMappingIdIndex<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.task_import_mapping>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.task_import_mapping>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.task_import_mapping>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.task_import_mapping>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getTaskImportMappingIdIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.task_import_mapping>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getTaskImportMappingIdIndexQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseTaskImportMappingIdIndex<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.task_import_mapping>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.task_import_mapping>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.task_import_mapping>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.task_import_mapping>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getTaskImportMappingIdIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.task_import_mapping>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getTaskImportMappingIdIndexQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getTaskMetadatasIndexQueryKey(
  options?: Parameters<typeof client.task_metadatas.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['task_metadatas', '/task_metadatas/', keyArgs] as const
}

export function getTaskMetadatasIndexQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.task_metadatas.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.task_metadatas.get>>['error'], null>,
>(options?: Parameters<typeof client.task_metadatas.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.task_metadatas.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getTaskMetadatasIndexQueryKey>
  >({
    queryKey: getTaskMetadatasIndexQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.task_metadatas.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useTaskMetadatasIndex<
  TData = Extract<Awaited<ReturnType<typeof client.task_metadatas.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.task_metadatas.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.task_metadatas.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getTaskMetadatasIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.task_metadatas.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getTaskMetadatasIndexQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseTaskMetadatasIndex<
  TData = Extract<Awaited<ReturnType<typeof client.task_metadatas.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.task_metadatas.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.task_metadatas.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getTaskMetadatasIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.task_metadatas.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getTaskMetadatasIndexQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getTaskMetadatasIdIndexQueryKey(
  params: Parameters<typeof client.task_metadatas>[0],
  options?: Parameters<ReturnType<typeof client.task_metadatas>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['task_metadatas', '/task_metadatas/{id}/', params, keyArgs] as const
}

export function getTaskMetadatasIdIndexQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.task_metadatas>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.task_metadatas>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.task_metadatas>[0],
  options?: Parameters<ReturnType<typeof client.task_metadatas>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.task_metadatas>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getTaskMetadatasIdIndexQueryKey>
  >({
    queryKey: getTaskMetadatasIdIndexQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .task_metadatas(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useTaskMetadatasIdIndex<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.task_metadatas>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.task_metadatas>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.task_metadatas>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.task_metadatas>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getTaskMetadatasIdIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.task_metadatas>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getTaskMetadatasIdIndexQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseTaskMetadatasIdIndex<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.task_metadatas>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.task_metadatas>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.task_metadatas>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.task_metadatas>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getTaskMetadatasIdIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.task_metadatas>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getTaskMetadatasIdIndexQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getTasksIndexQueryKey(options?: Parameters<typeof client.tasks.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['tasks', '/tasks/', keyArgs] as const
}

export function getTasksIndexQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.tasks.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.tasks.get>>['error'], null>,
>(options?: Parameters<typeof client.tasks.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.tasks.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getTasksIndexQueryKey>
  >({
    queryKey: getTasksIndexQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.tasks.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useTasksIndex<
  TData = Extract<Awaited<ReturnType<typeof client.tasks.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.tasks.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.tasks.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getTasksIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.tasks.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getTasksIndexQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseTasksIndex<
  TData = Extract<Awaited<ReturnType<typeof client.tasks.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.tasks.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.tasks.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getTasksIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.tasks.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getTasksIndexQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostTasksIndexMutationKey() {
  return ['tasks', '/tasks/', 'POST'] as const
}

export function getPostTasksIndexMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.tasks.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.tasks.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.tasks.post>[0]
      options?: Parameters<typeof client.tasks.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostTasksIndexMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.tasks.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostTasksIndex<
  TError = Exclude<Awaited<ReturnType<typeof client.tasks.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.tasks.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.tasks.post>[0]
          options?: Parameters<typeof client.tasks.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostTasksIndexMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostTasksReorderIndexMutationKey() {
  return ['tasks', '/tasks/reorder/', 'POST'] as const
}

export function getPostTasksReorderIndexMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.tasks.reorder.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.tasks.reorder.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.tasks.reorder.post>[0]
      options?: Parameters<typeof client.tasks.reorder.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostTasksReorderIndexMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.tasks.reorder.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostTasksReorderIndex<
  TError = Exclude<Awaited<ReturnType<typeof client.tasks.reorder.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.tasks.reorder.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.tasks.reorder.post>[0]
          options?: Parameters<typeof client.tasks.reorder.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostTasksReorderIndexMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostTasksRepositionIndexMutationKey() {
  return ['tasks', '/tasks/reposition/', 'POST'] as const
}

export function getPostTasksRepositionIndexMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.tasks.reposition.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.tasks.reposition.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.tasks.reposition.post>[0]
      options?: Parameters<typeof client.tasks.reposition.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostTasksRepositionIndexMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.tasks.reposition.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostTasksRepositionIndex<
  TError = Exclude<Awaited<ReturnType<typeof client.tasks.reposition.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.tasks.reposition.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.tasks.reposition.post>[0]
          options?: Parameters<typeof client.tasks.reposition.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostTasksRepositionIndexMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getTasksIdIndexQueryKey(
  params: Parameters<typeof client.tasks>[0],
  options?: Parameters<ReturnType<typeof client.tasks>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['tasks', '/tasks/{id}/', params, keyArgs] as const
}

export function getTasksIdIndexQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.tasks>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.tasks>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.tasks>[0],
  options?: Parameters<ReturnType<typeof client.tasks>['get']>[0],
) {
  return queryOptions<
    Extract<Awaited<ReturnType<ReturnType<typeof client.tasks>['get']>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getTasksIdIndexQueryKey>
  >({
    queryKey: getTasksIdIndexQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .tasks(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useTasksIdIndex<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.tasks>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.tasks>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.tasks>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.tasks>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getTasksIdIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.tasks>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getTasksIdIndexQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseTasksIdIndex<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.tasks>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.tasks>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.tasks>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.tasks>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getTasksIdIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.tasks>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getTasksIdIndexQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPutTasksIdIndexMutationKey() {
  return ['tasks', '/tasks/{id}/', 'PUT'] as const
}

export function getPutTasksIdIndexMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.tasks>['put']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.tasks>[0]) {
  return mutationOptions<
    Extract<Awaited<ReturnType<ReturnType<typeof client.tasks>['put']>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.tasks>['put']>[0]
      options?: Parameters<ReturnType<typeof client.tasks>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutTasksIdIndexMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.tasks(params).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutTasksIdIndex<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.tasks>['put']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.tasks>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.tasks>['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.tasks>['put']>[0]
          options?: Parameters<ReturnType<typeof client.tasks>['put']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutTasksIdIndexMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPatchTasksIdIndexMutationKey() {
  return ['tasks', '/tasks/{id}/', 'PATCH'] as const
}

export function getPatchTasksIdIndexMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.tasks>['patch']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.tasks>[0]) {
  return mutationOptions<
    Extract<Awaited<ReturnType<ReturnType<typeof client.tasks>['patch']>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.tasks>['patch']>[0]
      options?: Parameters<ReturnType<typeof client.tasks>['patch']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchTasksIdIndexMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.tasks(params).patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchTasksIdIndex<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.tasks>['patch']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.tasks>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.tasks>['patch']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.tasks>['patch']>[0]
          options?: Parameters<ReturnType<typeof client.tasks>['patch']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPatchTasksIdIndexMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostTasksIdAcceptIndexMutationKey() {
  return ['tasks', '/tasks/{id}/accept/', 'POST'] as const
}

export function getPostTasksIdAcceptIndexMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.tasks>['accept']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.tasks>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.tasks>['accept']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.tasks>['accept']['post']>[0]
      options?: Parameters<ReturnType<typeof client.tasks>['accept']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostTasksIdAcceptIndexMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.tasks(params).accept.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostTasksIdAcceptIndex<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.tasks>['accept']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.tasks>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.tasks>['accept']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.tasks>['accept']['post']>[0]
          options?: Parameters<ReturnType<typeof client.tasks>['accept']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostTasksIdAcceptIndexMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostTasksIdAccountChangeIndexMutationKey() {
  return ['tasks', '/tasks/{id}/account_change/', 'POST'] as const
}

export function getPostTasksIdAccountChangeIndexMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.tasks>['account_change']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.tasks>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.tasks>['account_change']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.tasks>['account_change']['post']>[0]
      options?: Parameters<ReturnType<typeof client.tasks>['account_change']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostTasksIdAccountChangeIndexMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.tasks(params).account_change.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostTasksIdAccountChangeIndex<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.tasks>['account_change']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.tasks>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.tasks>['account_change']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.tasks>['account_change']['post']>[0]
          options?: Parameters<ReturnType<typeof client.tasks>['account_change']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostTasksIdAccountChangeIndexMutationOptions<TError, TOnMutateResult>(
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

export function getPostTasksIdActivateIndexMutationKey() {
  return ['tasks', '/tasks/{id}/activate/', 'POST'] as const
}

export function getPostTasksIdActivateIndexMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.tasks>['activate']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.tasks>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.tasks>['activate']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.tasks>['activate']['post']>[0]
      options?: Parameters<ReturnType<typeof client.tasks>['activate']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostTasksIdActivateIndexMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.tasks(params).activate.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostTasksIdActivateIndex<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.tasks>['activate']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.tasks>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.tasks>['activate']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.tasks>['activate']['post']>[0]
          options?: Parameters<ReturnType<typeof client.tasks>['activate']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostTasksIdActivateIndexMutationOptions<TError, TOnMutateResult>(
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

export function getPostTasksIdAssignIndexMutationKey() {
  return ['tasks', '/tasks/{id}/assign/', 'POST'] as const
}

export function getPostTasksIdAssignIndexMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.tasks>['assign']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.tasks>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.tasks>['assign']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.tasks>['assign']['post']>[0]
      options?: Parameters<ReturnType<typeof client.tasks>['assign']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostTasksIdAssignIndexMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.tasks(params).assign.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostTasksIdAssignIndex<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.tasks>['assign']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.tasks>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.tasks>['assign']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.tasks>['assign']['post']>[0]
          options?: Parameters<ReturnType<typeof client.tasks>['assign']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostTasksIdAssignIndexMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostTasksIdCancelIndexMutationKey() {
  return ['tasks', '/tasks/{id}/cancel/', 'POST'] as const
}

export function getPostTasksIdCancelIndexMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.tasks>['cancel']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.tasks>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.tasks>['cancel']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.tasks>['cancel']['post']>[0]
      options?: Parameters<ReturnType<typeof client.tasks>['cancel']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostTasksIdCancelIndexMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.tasks(params).cancel.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostTasksIdCancelIndex<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.tasks>['cancel']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.tasks>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.tasks>['cancel']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.tasks>['cancel']['post']>[0]
          options?: Parameters<ReturnType<typeof client.tasks>['cancel']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostTasksIdCancelIndexMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostTasksIdCompleteIndexMutationKey() {
  return ['tasks', '/tasks/{id}/complete/', 'POST'] as const
}

export function getPostTasksIdCompleteIndexMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.tasks>['complete']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.tasks>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.tasks>['complete']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.tasks>['complete']['post']>[0]
      options?: Parameters<ReturnType<typeof client.tasks>['complete']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostTasksIdCompleteIndexMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.tasks(params).complete.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostTasksIdCompleteIndex<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.tasks>['complete']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.tasks>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.tasks>['complete']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.tasks>['complete']['post']>[0]
          options?: Parameters<ReturnType<typeof client.tasks>['complete']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostTasksIdCompleteIndexMutationOptions<TError, TOnMutateResult>(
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

export function getTasksIdDocumentsIndexQueryKey(
  params: Parameters<typeof client.tasks>[0],
  options?: Parameters<ReturnType<typeof client.tasks>['documents']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['tasks', '/tasks/{id}/documents/', params, keyArgs] as const
}

export function getTasksIdDocumentsIndexQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.tasks>['documents']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.tasks>['documents']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.tasks>[0],
  options?: Parameters<ReturnType<typeof client.tasks>['documents']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.tasks>['documents']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getTasksIdDocumentsIndexQueryKey>
  >({
    queryKey: getTasksIdDocumentsIndexQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .tasks(params)
        .documents.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useTasksIdDocumentsIndex<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.tasks>['documents']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.tasks>['documents']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.tasks>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.tasks>['documents']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getTasksIdDocumentsIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.tasks>['documents']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getTasksIdDocumentsIndexQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseTasksIdDocumentsIndex<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.tasks>['documents']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.tasks>['documents']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.tasks>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.tasks>['documents']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getTasksIdDocumentsIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.tasks>['documents']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getTasksIdDocumentsIndexQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getTasksIdEventsIndexQueryKey(
  params: Parameters<typeof client.tasks>[0],
  options?: Parameters<ReturnType<typeof client.tasks>['events']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['tasks', '/tasks/{id}/events/', params, keyArgs] as const
}

export function getTasksIdEventsIndexQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.tasks>['events']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.tasks>['events']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.tasks>[0],
  options?: Parameters<ReturnType<typeof client.tasks>['events']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.tasks>['events']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getTasksIdEventsIndexQueryKey>
  >({
    queryKey: getTasksIdEventsIndexQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .tasks(params)
        .events.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useTasksIdEventsIndex<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.tasks>['events']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.tasks>['events']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.tasks>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.tasks>['events']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getTasksIdEventsIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.tasks>['events']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getTasksIdEventsIndexQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseTasksIdEventsIndex<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.tasks>['events']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.tasks>['events']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.tasks>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.tasks>['events']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getTasksIdEventsIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.tasks>['events']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getTasksIdEventsIndexQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostTasksIdFailIndexMutationKey() {
  return ['tasks', '/tasks/{id}/fail/', 'POST'] as const
}

export function getPostTasksIdFailIndexMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.tasks>['fail']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.tasks>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.tasks>['fail']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.tasks>['fail']['post']>[0]
      options?: Parameters<ReturnType<typeof client.tasks>['fail']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostTasksIdFailIndexMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.tasks(params).fail.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostTasksIdFailIndex<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.tasks>['fail']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.tasks>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.tasks>['fail']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.tasks>['fail']['post']>[0]
          options?: Parameters<ReturnType<typeof client.tasks>['fail']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostTasksIdFailIndexMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostTasksIdRejectIndexMutationKey() {
  return ['tasks', '/tasks/{id}/reject/', 'POST'] as const
}

export function getPostTasksIdRejectIndexMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.tasks>['reject']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.tasks>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.tasks>['reject']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.tasks>['reject']['post']>[0]
      options?: Parameters<ReturnType<typeof client.tasks>['reject']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostTasksIdRejectIndexMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.tasks(params).reject.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostTasksIdRejectIndex<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.tasks>['reject']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.tasks>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.tasks>['reject']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.tasks>['reject']['post']>[0]
          options?: Parameters<ReturnType<typeof client.tasks>['reject']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostTasksIdRejectIndexMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getTasksIdSignaturesIndexQueryKey(
  params: Parameters<typeof client.tasks>[0],
  options?: Parameters<ReturnType<typeof client.tasks>['signatures']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['tasks', '/tasks/{id}/signatures/', params, keyArgs] as const
}

export function getTasksIdSignaturesIndexQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.tasks>['signatures']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.tasks>['signatures']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.tasks>[0],
  options?: Parameters<ReturnType<typeof client.tasks>['signatures']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.tasks>['signatures']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getTasksIdSignaturesIndexQueryKey>
  >({
    queryKey: getTasksIdSignaturesIndexQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .tasks(params)
        .signatures.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useTasksIdSignaturesIndex<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.tasks>['signatures']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.tasks>['signatures']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.tasks>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.tasks>['signatures']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getTasksIdSignaturesIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.tasks>['signatures']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getTasksIdSignaturesIndexQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseTasksIdSignaturesIndex<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.tasks>['signatures']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.tasks>['signatures']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.tasks>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.tasks>['signatures']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getTasksIdSignaturesIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.tasks>['signatures']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getTasksIdSignaturesIndexQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostTasksIdTransitIndexMutationKey() {
  return ['tasks', '/tasks/{id}/transit/', 'POST'] as const
}

export function getPostTasksIdTransitIndexMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.tasks>['transit']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.tasks>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.tasks>['transit']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.tasks>['transit']['post']>[0]
      options?: Parameters<ReturnType<typeof client.tasks>['transit']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostTasksIdTransitIndexMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.tasks(params).transit.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostTasksIdTransitIndex<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.tasks>['transit']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.tasks>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.tasks>['transit']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.tasks>['transit']['post']>[0]
          options?: Parameters<ReturnType<typeof client.tasks>['transit']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostTasksIdTransitIndexMutationOptions<TError, TOnMutateResult>(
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

export function getPostTasksIdUnacceptIndexMutationKey() {
  return ['tasks', '/tasks/{id}/unaccept/', 'POST'] as const
}

export function getPostTasksIdUnacceptIndexMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.tasks>['unaccept']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.tasks>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.tasks>['unaccept']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.tasks>['unaccept']['post']>[0]
      options?: Parameters<ReturnType<typeof client.tasks>['unaccept']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostTasksIdUnacceptIndexMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.tasks(params).unaccept.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostTasksIdUnacceptIndex<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.tasks>['unaccept']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.tasks>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.tasks>['unaccept']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.tasks>['unaccept']['post']>[0]
          options?: Parameters<ReturnType<typeof client.tasks>['unaccept']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostTasksIdUnacceptIndexMutationOptions<TError, TOnMutateResult>(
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

export function getPostTasksIdUnassignIndexMutationKey() {
  return ['tasks', '/tasks/{id}/unassign/', 'POST'] as const
}

export function getPostTasksIdUnassignIndexMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.tasks>['unassign']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.tasks>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.tasks>['unassign']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.tasks>['unassign']['post']>[0]
      options?: Parameters<ReturnType<typeof client.tasks>['unassign']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostTasksIdUnassignIndexMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.tasks(params).unassign.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostTasksIdUnassignIndex<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.tasks>['unassign']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.tasks>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.tasks>['unassign']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.tasks>['unassign']['post']>[0]
          options?: Parameters<ReturnType<typeof client.tasks>['unassign']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostTasksIdUnassignIndexMutationOptions<TError, TOnMutateResult>(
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

export function getTimeLocationFeaturesIndexQueryKey(
  options?: Parameters<typeof client.time_location_features.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['time_location_features', '/time_location_features/', keyArgs] as const
}

export function getTimeLocationFeaturesIndexQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.time_location_features.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.time_location_features.get>>['error'], null>,
>(options?: Parameters<typeof client.time_location_features.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.time_location_features.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getTimeLocationFeaturesIndexQueryKey>
  >({
    queryKey: getTimeLocationFeaturesIndexQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.time_location_features.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useTimeLocationFeaturesIndex<
  TData = Extract<
    Awaited<ReturnType<typeof client.time_location_features.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.time_location_features.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.time_location_features.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getTimeLocationFeaturesIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.time_location_features.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getTimeLocationFeaturesIndexQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseTimeLocationFeaturesIndex<
  TData = Extract<
    Awaited<ReturnType<typeof client.time_location_features.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.time_location_features.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.time_location_features.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getTimeLocationFeaturesIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.time_location_features.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getTimeLocationFeaturesIndexQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostTimeLocationFeaturesIndexMutationKey() {
  return ['time_location_features', '/time_location_features/', 'POST'] as const
}

export function getPostTimeLocationFeaturesIndexMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.time_location_features.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.time_location_features.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.time_location_features.post>[0]
      options?: Parameters<typeof client.time_location_features.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostTimeLocationFeaturesIndexMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.time_location_features.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostTimeLocationFeaturesIndex<
  TError = Exclude<Awaited<ReturnType<typeof client.time_location_features.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.time_location_features.post>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<typeof client.time_location_features.post>[0]
          options?: Parameters<typeof client.time_location_features.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostTimeLocationFeaturesIndexMutationOptions<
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

export function getTimeLocationFeaturesIdIndexQueryKey(
  params: Parameters<typeof client.time_location_features>[0],
  options?: Parameters<ReturnType<typeof client.time_location_features>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['time_location_features', '/time_location_features/{id}/', params, keyArgs] as const
}

export function getTimeLocationFeaturesIdIndexQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.time_location_features>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.time_location_features>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.time_location_features>[0],
  options?: Parameters<ReturnType<typeof client.time_location_features>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.time_location_features>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getTimeLocationFeaturesIdIndexQueryKey>
  >({
    queryKey: getTimeLocationFeaturesIdIndexQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .time_location_features(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useTimeLocationFeaturesIdIndex<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.time_location_features>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.time_location_features>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.time_location_features>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.time_location_features>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getTimeLocationFeaturesIdIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.time_location_features>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getTimeLocationFeaturesIdIndexQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseTimeLocationFeaturesIdIndex<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.time_location_features>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.time_location_features>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.time_location_features>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.time_location_features>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getTimeLocationFeaturesIdIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.time_location_features>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getTimeLocationFeaturesIdIndexQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPutTimeLocationFeaturesIdIndexMutationKey() {
  return ['time_location_features', '/time_location_features/{id}/', 'PUT'] as const
}

export function getPutTimeLocationFeaturesIdIndexMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.time_location_features>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.time_location_features>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.time_location_features>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.time_location_features>['put']>[0]
      options?: Parameters<ReturnType<typeof client.time_location_features>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutTimeLocationFeaturesIdIndexMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.time_location_features(params).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutTimeLocationFeaturesIdIndex<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.time_location_features>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.time_location_features>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.time_location_features>['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.time_location_features>['put']>[0]
          options?: Parameters<ReturnType<typeof client.time_location_features>['put']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutTimeLocationFeaturesIdIndexMutationOptions<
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

export function getDeleteTimeLocationFeaturesIdIndexMutationKey() {
  return ['time_location_features', '/time_location_features/{id}/', 'DELETE'] as const
}

export function getDeleteTimeLocationFeaturesIdIndexMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.time_location_features>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.time_location_features>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.time_location_features>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.time_location_features>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.time_location_features>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteTimeLocationFeaturesIdIndexMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.time_location_features(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteTimeLocationFeaturesIdIndex<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.time_location_features>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.time_location_features>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.time_location_features>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.time_location_features>['delete']>[0]
          options?: Parameters<ReturnType<typeof client.time_location_features>['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteTimeLocationFeaturesIdIndexMutationOptions<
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

export function getPatchTimeLocationFeaturesIdIndexMutationKey() {
  return ['time_location_features', '/time_location_features/{id}/', 'PATCH'] as const
}

export function getPatchTimeLocationFeaturesIdIndexMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.time_location_features>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.time_location_features>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.time_location_features>['patch']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.time_location_features>['patch']>[0]
      options?: Parameters<ReturnType<typeof client.time_location_features>['patch']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchTimeLocationFeaturesIdIndexMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.time_location_features(params).patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchTimeLocationFeaturesIdIndex<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.time_location_features>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.time_location_features>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.time_location_features>['patch']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.time_location_features>['patch']>[0]
          options?: Parameters<ReturnType<typeof client.time_location_features>['patch']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPatchTimeLocationFeaturesIdIndexMutationOptions<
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

export function getTimeLocationsIndexQueryKey(
  options?: Parameters<typeof client.time_locations.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['time_locations', '/time_locations/', keyArgs] as const
}

export function getTimeLocationsIndexQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.time_locations.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.time_locations.get>>['error'], null>,
>(options?: Parameters<typeof client.time_locations.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.time_locations.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getTimeLocationsIndexQueryKey>
  >({
    queryKey: getTimeLocationsIndexQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.time_locations.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useTimeLocationsIndex<
  TData = Extract<Awaited<ReturnType<typeof client.time_locations.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.time_locations.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.time_locations.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getTimeLocationsIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.time_locations.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getTimeLocationsIndexQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseTimeLocationsIndex<
  TData = Extract<Awaited<ReturnType<typeof client.time_locations.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.time_locations.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.time_locations.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getTimeLocationsIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.time_locations.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getTimeLocationsIndexQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostTimeLocationsIndexMutationKey() {
  return ['time_locations', '/time_locations/', 'POST'] as const
}

export function getPostTimeLocationsIndexMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.time_locations.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.time_locations.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.time_locations.post>[0]
      options?: Parameters<typeof client.time_locations.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostTimeLocationsIndexMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.time_locations.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostTimeLocationsIndex<
  TError = Exclude<Awaited<ReturnType<typeof client.time_locations.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.time_locations.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.time_locations.post>[0]
          options?: Parameters<typeof client.time_locations.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostTimeLocationsIndexMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getTimeLocationsIdIndexQueryKey(
  params: Parameters<typeof client.time_locations>[0],
  options?: Parameters<ReturnType<typeof client.time_locations>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['time_locations', '/time_locations/{id}/', params, keyArgs] as const
}

export function getTimeLocationsIdIndexQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.time_locations>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.time_locations>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.time_locations>[0],
  options?: Parameters<ReturnType<typeof client.time_locations>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.time_locations>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getTimeLocationsIdIndexQueryKey>
  >({
    queryKey: getTimeLocationsIdIndexQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .time_locations(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useTimeLocationsIdIndex<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.time_locations>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.time_locations>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.time_locations>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.time_locations>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getTimeLocationsIdIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.time_locations>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getTimeLocationsIdIndexQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseTimeLocationsIdIndex<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.time_locations>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.time_locations>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.time_locations>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.time_locations>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getTimeLocationsIdIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.time_locations>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getTimeLocationsIdIndexQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getTrackersIndexQueryKey(options?: Parameters<typeof client.trackers.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['trackers', '/trackers/', keyArgs] as const
}

export function getTrackersIndexQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.trackers.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.trackers.get>>['error'], null>,
>(options?: Parameters<typeof client.trackers.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.trackers.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getTrackersIndexQueryKey>
  >({
    queryKey: getTrackersIndexQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.trackers.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useTrackersIndex<
  TData = Extract<Awaited<ReturnType<typeof client.trackers.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.trackers.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.trackers.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getTrackersIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.trackers.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getTrackersIndexQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseTrackersIndex<
  TData = Extract<Awaited<ReturnType<typeof client.trackers.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.trackers.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.trackers.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getTrackersIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.trackers.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getTrackersIndexQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostTrackersIndexMutationKey() {
  return ['trackers', '/trackers/', 'POST'] as const
}

export function getPostTrackersIndexMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.trackers.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.trackers.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.trackers.post>[0]
      options?: Parameters<typeof client.trackers.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostTrackersIndexMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.trackers.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostTrackersIndex<
  TError = Exclude<Awaited<ReturnType<typeof client.trackers.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.trackers.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.trackers.post>[0]
          options?: Parameters<typeof client.trackers.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostTrackersIndexMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getTrackersIdIndexQueryKey(
  params: Parameters<typeof client.trackers>[0],
  options?: Parameters<ReturnType<typeof client.trackers>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['trackers', '/trackers/{id}/', params, keyArgs] as const
}

export function getTrackersIdIndexQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.trackers>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.trackers>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.trackers>[0],
  options?: Parameters<ReturnType<typeof client.trackers>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.trackers>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getTrackersIdIndexQueryKey>
  >({
    queryKey: getTrackersIdIndexQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .trackers(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useTrackersIdIndex<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.trackers>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.trackers>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.trackers>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.trackers>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getTrackersIdIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.trackers>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getTrackersIdIndexQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseTrackersIdIndex<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.trackers>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.trackers>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.trackers>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.trackers>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getTrackersIdIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.trackers>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getTrackersIdIndexQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPutTrackersIdIndexMutationKey() {
  return ['trackers', '/trackers/{id}/', 'PUT'] as const
}

export function getPutTrackersIdIndexMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.trackers>['put']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.trackers>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.trackers>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.trackers>['put']>[0]
      options?: Parameters<ReturnType<typeof client.trackers>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutTrackersIdIndexMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.trackers(params).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutTrackersIdIndex<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.trackers>['put']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.trackers>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.trackers>['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.trackers>['put']>[0]
          options?: Parameters<ReturnType<typeof client.trackers>['put']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutTrackersIdIndexMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPatchTrackersIdIndexMutationKey() {
  return ['trackers', '/trackers/{id}/', 'PATCH'] as const
}

export function getPatchTrackersIdIndexMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.trackers>['patch']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.trackers>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.trackers>['patch']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.trackers>['patch']>[0]
      options?: Parameters<ReturnType<typeof client.trackers>['patch']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchTrackersIdIndexMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.trackers(params).patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchTrackersIdIndex<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.trackers>['patch']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.trackers>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.trackers>['patch']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.trackers>['patch']>[0]
          options?: Parameters<ReturnType<typeof client.trackers>['patch']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPatchTrackersIdIndexMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getTrackersIdPublicIndexQueryKey(
  params: Parameters<typeof client.trackers>[0],
  options?: Parameters<ReturnType<typeof client.trackers>['public']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['trackers', '/trackers/{id}/public/', params, keyArgs] as const
}

export function getTrackersIdPublicIndexQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.trackers>['public']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.trackers>['public']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.trackers>[0],
  options?: Parameters<ReturnType<typeof client.trackers>['public']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.trackers>['public']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getTrackersIdPublicIndexQueryKey>
  >({
    queryKey: getTrackersIdPublicIndexQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .trackers(params)
        .public.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useTrackersIdPublicIndex<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.trackers>['public']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.trackers>['public']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.trackers>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.trackers>['public']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getTrackersIdPublicIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.trackers>['public']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getTrackersIdPublicIndexQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseTrackersIdPublicIndex<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.trackers>['public']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.trackers>['public']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.trackers>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.trackers>['public']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getTrackersIdPublicIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.trackers>['public']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getTrackersIdPublicIndexQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getUsersIndexQueryKey(options?: Parameters<typeof client.users.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['users', '/users/', keyArgs] as const
}

export function getUsersIndexQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.users.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.users.get>>['error'], null>,
>(options?: Parameters<typeof client.users.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.users.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getUsersIndexQueryKey>
  >({
    queryKey: getUsersIndexQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.users.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useUsersIndex<
  TData = Extract<Awaited<ReturnType<typeof client.users.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.users.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.users.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getUsersIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.users.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getUsersIndexQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseUsersIndex<
  TData = Extract<Awaited<ReturnType<typeof client.users.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.users.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.users.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getUsersIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.users.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getUsersIndexQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostUsersIndexMutationKey() {
  return ['users', '/users/', 'POST'] as const
}

export function getPostUsersIndexMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.users.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.users.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.users.post>[0]
      options?: Parameters<typeof client.users.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostUsersIndexMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.users.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostUsersIndex<
  TError = Exclude<Awaited<ReturnType<typeof client.users.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.users.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.users.post>[0]
          options?: Parameters<typeof client.users.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostUsersIndexMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getUsersIdIndexQueryKey(
  params: Parameters<typeof client.users>[0],
  options?: Parameters<ReturnType<typeof client.users>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['users', '/users/{id}/', params, keyArgs] as const
}

export function getUsersIdIndexQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.users>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.users>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.users>[0],
  options?: Parameters<ReturnType<typeof client.users>['get']>[0],
) {
  return queryOptions<
    Extract<Awaited<ReturnType<ReturnType<typeof client.users>['get']>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getUsersIdIndexQueryKey>
  >({
    queryKey: getUsersIdIndexQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .users(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useUsersIdIndex<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.users>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.users>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.users>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.users>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getUsersIdIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.users>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getUsersIdIndexQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseUsersIdIndex<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.users>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.users>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.users>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.users>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getUsersIdIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.users>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getUsersIdIndexQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPutUsersIdIndexMutationKey() {
  return ['users', '/users/{id}/', 'PUT'] as const
}

export function getPutUsersIdIndexMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.users>['put']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.users>[0]) {
  return mutationOptions<
    Extract<Awaited<ReturnType<ReturnType<typeof client.users>['put']>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.users>['put']>[0]
      options?: Parameters<ReturnType<typeof client.users>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutUsersIdIndexMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.users(params).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutUsersIdIndex<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.users>['put']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.users>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.users>['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.users>['put']>[0]
          options?: Parameters<ReturnType<typeof client.users>['put']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutUsersIdIndexMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDeleteUsersIdIndexMutationKey() {
  return ['users', '/users/{id}/', 'DELETE'] as const
}

export function getDeleteUsersIdIndexMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.users>['delete']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.users>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.users>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.users>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.users>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteUsersIdIndexMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.users(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteUsersIdIndex<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.users>['delete']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.users>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.users>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.users>['delete']>[0]
          options?: Parameters<ReturnType<typeof client.users>['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteUsersIdIndexMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPatchUsersIdIndexMutationKey() {
  return ['users', '/users/{id}/', 'PATCH'] as const
}

export function getPatchUsersIdIndexMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.users>['patch']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.users>[0]) {
  return mutationOptions<
    Extract<Awaited<ReturnType<ReturnType<typeof client.users>['patch']>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.users>['patch']>[0]
      options?: Parameters<ReturnType<typeof client.users>['patch']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchUsersIdIndexMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.users(params).patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchUsersIdIndex<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.users>['patch']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.users>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.users>['patch']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.users>['patch']>[0]
          options?: Parameters<ReturnType<typeof client.users>['patch']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPatchUsersIdIndexMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostUsersIdActivateIndexMutationKey() {
  return ['users', '/users/{id}/activate/', 'POST'] as const
}

export function getPostUsersIdActivateIndexMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.users>['activate']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.users>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.users>['activate']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.users>['activate']['post']>[0]
      options?: Parameters<ReturnType<typeof client.users>['activate']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostUsersIdActivateIndexMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.users(params).activate.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostUsersIdActivateIndex<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.users>['activate']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.users>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.users>['activate']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.users>['activate']['post']>[0]
          options?: Parameters<ReturnType<typeof client.users>['activate']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostUsersIdActivateIndexMutationOptions<TError, TOnMutateResult>(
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

export function getUsersIdOnDutyIndexQueryKey(
  params: Parameters<typeof client.users>[0],
  options?: Parameters<ReturnType<typeof client.users>['on_duty']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['users', '/users/{id}/on_duty/', params, keyArgs] as const
}

export function getUsersIdOnDutyIndexQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.users>['on_duty']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.users>['on_duty']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.users>[0],
  options?: Parameters<ReturnType<typeof client.users>['on_duty']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.users>['on_duty']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getUsersIdOnDutyIndexQueryKey>
  >({
    queryKey: getUsersIdOnDutyIndexQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .users(params)
        .on_duty.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useUsersIdOnDutyIndex<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.users>['on_duty']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.users>['on_duty']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.users>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.users>['on_duty']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getUsersIdOnDutyIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.users>['on_duty']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getUsersIdOnDutyIndexQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseUsersIdOnDutyIndex<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.users>['on_duty']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.users>['on_duty']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.users>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.users>['on_duty']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getUsersIdOnDutyIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.users>['on_duty']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getUsersIdOnDutyIndexQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPutUsersIdOnDutyIndexMutationKey() {
  return ['users', '/users/{id}/on_duty/', 'PUT'] as const
}

export function getPutUsersIdOnDutyIndexMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.users>['on_duty']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.users>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.users>['on_duty']['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.users>['on_duty']['put']>[0]
      options?: Parameters<ReturnType<typeof client.users>['on_duty']['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutUsersIdOnDutyIndexMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.users(params).on_duty.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutUsersIdOnDutyIndex<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.users>['on_duty']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.users>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.users>['on_duty']['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.users>['on_duty']['put']>[0]
          options?: Parameters<ReturnType<typeof client.users>['on_duty']['put']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutUsersIdOnDutyIndexMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDeleteUsersIdOnDutyIndexMutationKey() {
  return ['users', '/users/{id}/on_duty/', 'DELETE'] as const
}

export function getDeleteUsersIdOnDutyIndexMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.users>['on_duty']['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.users>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.users>['on_duty']['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.users>['on_duty']['delete']>[0]
      options?: Parameters<ReturnType<typeof client.users>['on_duty']['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteUsersIdOnDutyIndexMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.users(params).on_duty.delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteUsersIdOnDutyIndex<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.users>['on_duty']['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.users>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.users>['on_duty']['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.users>['on_duty']['delete']>[0]
          options?: Parameters<ReturnType<typeof client.users>['on_duty']['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteUsersIdOnDutyIndexMutationOptions<TError, TOnMutateResult>(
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

export function getUsersOnDutyLogIndexQueryKey(
  options?: Parameters<typeof client.users_on_duty_log.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['users_on_duty_log', '/users_on_duty_log/', keyArgs] as const
}

export function getUsersOnDutyLogIndexQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.users_on_duty_log.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.users_on_duty_log.get>>['error'], null>,
>(options?: Parameters<typeof client.users_on_duty_log.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.users_on_duty_log.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getUsersOnDutyLogIndexQueryKey>
  >({
    queryKey: getUsersOnDutyLogIndexQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.users_on_duty_log.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useUsersOnDutyLogIndex<
  TData = Extract<
    Awaited<ReturnType<typeof client.users_on_duty_log.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.users_on_duty_log.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.users_on_duty_log.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getUsersOnDutyLogIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.users_on_duty_log.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getUsersOnDutyLogIndexQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseUsersOnDutyLogIndex<
  TData = Extract<
    Awaited<ReturnType<typeof client.users_on_duty_log.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.users_on_duty_log.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.users_on_duty_log.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getUsersOnDutyLogIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.users_on_duty_log.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getUsersOnDutyLogIndexQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostUsersOnDutyLogIndexMutationKey() {
  return ['users_on_duty_log', '/users_on_duty_log/', 'POST'] as const
}

export function getPostUsersOnDutyLogIndexMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.users_on_duty_log.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.users_on_duty_log.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.users_on_duty_log.post>[0]
      options?: Parameters<typeof client.users_on_duty_log.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostUsersOnDutyLogIndexMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.users_on_duty_log.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostUsersOnDutyLogIndex<
  TError = Exclude<Awaited<ReturnType<typeof client.users_on_duty_log.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.users_on_duty_log.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.users_on_duty_log.post>[0]
          options?: Parameters<typeof client.users_on_duty_log.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostUsersOnDutyLogIndexMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getUsersOnDutyLogIdIndexQueryKey(
  params: Parameters<typeof client.users_on_duty_log>[0],
  options?: Parameters<ReturnType<typeof client.users_on_duty_log>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['users_on_duty_log', '/users_on_duty_log/{id}/', params, keyArgs] as const
}

export function getUsersOnDutyLogIdIndexQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.users_on_duty_log>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.users_on_duty_log>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.users_on_duty_log>[0],
  options?: Parameters<ReturnType<typeof client.users_on_duty_log>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.users_on_duty_log>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getUsersOnDutyLogIdIndexQueryKey>
  >({
    queryKey: getUsersOnDutyLogIdIndexQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .users_on_duty_log(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useUsersOnDutyLogIdIndex<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.users_on_duty_log>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.users_on_duty_log>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.users_on_duty_log>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.users_on_duty_log>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getUsersOnDutyLogIdIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.users_on_duty_log>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getUsersOnDutyLogIdIndexQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseUsersOnDutyLogIdIndex<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.users_on_duty_log>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.users_on_duty_log>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.users_on_duty_log>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.users_on_duty_log>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getUsersOnDutyLogIdIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.users_on_duty_log>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getUsersOnDutyLogIdIndexQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getWebhooksIndexQueryKey(options?: Parameters<typeof client.webhooks.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['webhooks', '/webhooks/', keyArgs] as const
}

export function getWebhooksIndexQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.webhooks.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.webhooks.get>>['error'], null>,
>(options?: Parameters<typeof client.webhooks.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.webhooks.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getWebhooksIndexQueryKey>
  >({
    queryKey: getWebhooksIndexQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.webhooks.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useWebhooksIndex<
  TData = Extract<Awaited<ReturnType<typeof client.webhooks.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.webhooks.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.webhooks.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getWebhooksIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.webhooks.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getWebhooksIndexQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseWebhooksIndex<
  TData = Extract<Awaited<ReturnType<typeof client.webhooks.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.webhooks.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.webhooks.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getWebhooksIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.webhooks.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getWebhooksIndexQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostWebhooksIndexMutationKey() {
  return ['webhooks', '/webhooks/', 'POST'] as const
}

export function getPostWebhooksIndexMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.webhooks.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.webhooks.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.webhooks.post>[0]
      options?: Parameters<typeof client.webhooks.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostWebhooksIndexMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.webhooks.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostWebhooksIndex<
  TError = Exclude<Awaited<ReturnType<typeof client.webhooks.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.webhooks.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.webhooks.post>[0]
          options?: Parameters<typeof client.webhooks.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostWebhooksIndexMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getWebhooksIdIndexQueryKey(
  params: Parameters<typeof client.webhooks>[0],
  options?: Parameters<ReturnType<typeof client.webhooks>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['webhooks', '/webhooks/{id}/', params, keyArgs] as const
}

export function getWebhooksIdIndexQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.webhooks>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.webhooks>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.webhooks>[0],
  options?: Parameters<ReturnType<typeof client.webhooks>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.webhooks>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getWebhooksIdIndexQueryKey>
  >({
    queryKey: getWebhooksIdIndexQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .webhooks(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useWebhooksIdIndex<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.webhooks>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.webhooks>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.webhooks>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.webhooks>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getWebhooksIdIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.webhooks>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getWebhooksIdIndexQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseWebhooksIdIndex<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.webhooks>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.webhooks>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.webhooks>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.webhooks>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getWebhooksIdIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.webhooks>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getWebhooksIdIndexQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPutWebhooksIdIndexMutationKey() {
  return ['webhooks', '/webhooks/{id}/', 'PUT'] as const
}

export function getPutWebhooksIdIndexMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.webhooks>['put']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.webhooks>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.webhooks>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.webhooks>['put']>[0]
      options?: Parameters<ReturnType<typeof client.webhooks>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutWebhooksIdIndexMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.webhooks(params).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutWebhooksIdIndex<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.webhooks>['put']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.webhooks>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.webhooks>['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.webhooks>['put']>[0]
          options?: Parameters<ReturnType<typeof client.webhooks>['put']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutWebhooksIdIndexMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDeleteWebhooksIdIndexMutationKey() {
  return ['webhooks', '/webhooks/{id}/', 'DELETE'] as const
}

export function getDeleteWebhooksIdIndexMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.webhooks>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.webhooks>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.webhooks>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.webhooks>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.webhooks>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteWebhooksIdIndexMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.webhooks(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteWebhooksIdIndex<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.webhooks>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.webhooks>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.webhooks>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.webhooks>['delete']>[0]
          options?: Parameters<ReturnType<typeof client.webhooks>['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteWebhooksIdIndexMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPatchWebhooksIdIndexMutationKey() {
  return ['webhooks', '/webhooks/{id}/', 'PATCH'] as const
}

export function getPatchWebhooksIdIndexMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.webhooks>['patch']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.webhooks>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.webhooks>['patch']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.webhooks>['patch']>[0]
      options?: Parameters<ReturnType<typeof client.webhooks>['patch']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchWebhooksIdIndexMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.webhooks(params).patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchWebhooksIdIndex<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.webhooks>['patch']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.webhooks>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.webhooks>['patch']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.webhooks>['patch']>[0]
          options?: Parameters<ReturnType<typeof client.webhooks>['patch']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPatchWebhooksIdIndexMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostWebhooksIdActiveIndexMutationKey() {
  return ['webhooks', '/webhooks/{id}/active/', 'POST'] as const
}

export function getPostWebhooksIdActiveIndexMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.webhooks>['active']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.webhooks>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.webhooks>['active']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.webhooks>['active']['post']>[0]
      options?: Parameters<ReturnType<typeof client.webhooks>['active']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostWebhooksIdActiveIndexMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.webhooks(params).active.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostWebhooksIdActiveIndex<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.webhooks>['active']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.webhooks>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.webhooks>['active']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.webhooks>['active']['post']>[0]
          options?: Parameters<ReturnType<typeof client.webhooks>['active']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostWebhooksIdActiveIndexMutationOptions<TError, TOnMutateResult>(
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

export function getPostWebhooksIdInactiveIndexMutationKey() {
  return ['webhooks', '/webhooks/{id}/inactive/', 'POST'] as const
}

export function getPostWebhooksIdInactiveIndexMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.webhooks>['inactive']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.webhooks>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.webhooks>['inactive']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.webhooks>['inactive']['post']>[0]
      options?: Parameters<ReturnType<typeof client.webhooks>['inactive']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostWebhooksIdInactiveIndexMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.webhooks(params).inactive.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostWebhooksIdInactiveIndex<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.webhooks>['inactive']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.webhooks>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.webhooks>['inactive']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.webhooks>['inactive']['post']>[0]
          options?: Parameters<ReturnType<typeof client.webhooks>['inactive']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostWebhooksIdInactiveIndexMutationOptions<TError, TOnMutateResult>(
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

export function getWorkerFeaturesIndexQueryKey(
  options?: Parameters<typeof client.worker_features.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['worker_features', '/worker_features/', keyArgs] as const
}

export function getWorkerFeaturesIndexQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.worker_features.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.worker_features.get>>['error'], null>,
>(options?: Parameters<typeof client.worker_features.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.worker_features.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getWorkerFeaturesIndexQueryKey>
  >({
    queryKey: getWorkerFeaturesIndexQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.worker_features.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useWorkerFeaturesIndex<
  TData = Extract<Awaited<ReturnType<typeof client.worker_features.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.worker_features.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.worker_features.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getWorkerFeaturesIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.worker_features.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getWorkerFeaturesIndexQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseWorkerFeaturesIndex<
  TData = Extract<Awaited<ReturnType<typeof client.worker_features.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.worker_features.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.worker_features.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getWorkerFeaturesIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.worker_features.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getWorkerFeaturesIndexQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getWorkerFeaturesUserIdIndexQueryKey(
  params: Parameters<typeof client.worker_features>[0],
  options?: Parameters<ReturnType<typeof client.worker_features>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['worker_features', '/worker_features/{user_id}/', params, keyArgs] as const
}

export function getWorkerFeaturesUserIdIndexQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.worker_features>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.worker_features>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.worker_features>[0],
  options?: Parameters<ReturnType<typeof client.worker_features>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.worker_features>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getWorkerFeaturesUserIdIndexQueryKey>
  >({
    queryKey: getWorkerFeaturesUserIdIndexQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .worker_features(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useWorkerFeaturesUserIdIndex<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.worker_features>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.worker_features>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.worker_features>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.worker_features>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getWorkerFeaturesUserIdIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.worker_features>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getWorkerFeaturesUserIdIndexQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseWorkerFeaturesUserIdIndex<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.worker_features>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.worker_features>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.worker_features>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.worker_features>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getWorkerFeaturesUserIdIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.worker_features>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getWorkerFeaturesUserIdIndexQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getWorkerTracksIndexQueryKey(
  options?: Parameters<typeof client.worker_tracks.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['worker_tracks', '/worker_tracks/', keyArgs] as const
}

export function getWorkerTracksIndexQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.worker_tracks.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.worker_tracks.get>>['error'], null>,
>(options?: Parameters<typeof client.worker_tracks.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.worker_tracks.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getWorkerTracksIndexQueryKey>
  >({
    queryKey: getWorkerTracksIndexQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.worker_tracks.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useWorkerTracksIndex<
  TData = Extract<Awaited<ReturnType<typeof client.worker_tracks.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.worker_tracks.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.worker_tracks.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getWorkerTracksIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.worker_tracks.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getWorkerTracksIndexQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseWorkerTracksIndex<
  TData = Extract<Awaited<ReturnType<typeof client.worker_tracks.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.worker_tracks.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.worker_tracks.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getWorkerTracksIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.worker_tracks.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getWorkerTracksIndexQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getWorkingStateIndexQueryKey(
  options?: Parameters<typeof client.working_state.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['working_state', '/working_state/', keyArgs] as const
}

export function getWorkingStateIndexQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.working_state.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.working_state.get>>['error'], null>,
>(options?: Parameters<typeof client.working_state.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.working_state.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getWorkingStateIndexQueryKey>
  >({
    queryKey: getWorkingStateIndexQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.working_state.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useWorkingStateIndex<
  TData = Extract<Awaited<ReturnType<typeof client.working_state.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.working_state.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.working_state.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getWorkingStateIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.working_state.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getWorkingStateIndexQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseWorkingStateIndex<
  TData = Extract<Awaited<ReturnType<typeof client.working_state.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.working_state.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.working_state.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getWorkingStateIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.working_state.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getWorkingStateIndexQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostWorkingStateIndexMutationKey() {
  return ['working_state', '/working_state/', 'POST'] as const
}

export function getPostWorkingStateIndexMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.working_state.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.working_state.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.working_state.post>[0]
      options?: Parameters<typeof client.working_state.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostWorkingStateIndexMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.working_state.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostWorkingStateIndex<
  TError = Exclude<Awaited<ReturnType<typeof client.working_state.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.working_state.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.working_state.post>[0]
          options?: Parameters<typeof client.working_state.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostWorkingStateIndexMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getWorkingStateIdIndexQueryKey(
  params: Parameters<typeof client.working_state>[0],
  options?: Parameters<ReturnType<typeof client.working_state>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['working_state', '/working_state/{id}/', params, keyArgs] as const
}

export function getWorkingStateIdIndexQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.working_state>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.working_state>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.working_state>[0],
  options?: Parameters<ReturnType<typeof client.working_state>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.working_state>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getWorkingStateIdIndexQueryKey>
  >({
    queryKey: getWorkingStateIdIndexQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .working_state(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useWorkingStateIdIndex<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.working_state>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.working_state>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.working_state>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.working_state>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getWorkingStateIdIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.working_state>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getWorkingStateIdIndexQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseWorkingStateIdIndex<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.working_state>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.working_state>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.working_state>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.working_state>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getWorkingStateIdIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.working_state>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getWorkingStateIdIndexQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}
