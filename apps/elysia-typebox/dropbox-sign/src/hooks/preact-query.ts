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

export function getAccountKey() {
  return ['account'] as const
}

export function getApiAppKey() {
  return ['api_app'] as const
}

export function getApiKeyKey() {
  return ['api_key'] as const
}

export function getBulkSendJobKey() {
  return ['bulk_send_job'] as const
}

export function getDocumentKey() {
  return ['document'] as const
}

export function getEmbeddedKey() {
  return ['embedded'] as const
}

export function getFaxKey() {
  return ['fax'] as const
}

export function getFaxLineKey() {
  return ['fax_line'] as const
}

export function getOauthKey() {
  return ['oauth'] as const
}

export function getReportKey() {
  return ['report'] as const
}

export function getSignatureRequestKey() {
  return ['signature_request'] as const
}

export function getTeamKey() {
  return ['team'] as const
}

export function getTemplateKey() {
  return ['template'] as const
}

export function getUnclaimedDraftKey() {
  return ['unclaimed_draft'] as const
}

export function getApiKeyQueryKey(options?: Parameters<typeof client.api_key.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api_key', '/api_key', keyArgs] as const
}

export function getApiKeyQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.api_key.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api_key.get>>['error'], null>,
>(options?: Parameters<typeof client.api_key.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.api_key.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getApiKeyQueryKey>
  >({
    queryKey: getApiKeyQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api_key.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useApiKey<
  TData = Extract<Awaited<ReturnType<typeof client.api_key.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api_key.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.api_key.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getApiKeyQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api_key.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getApiKeyQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseApiKey<
  TData = Extract<Awaited<ReturnType<typeof client.api_key.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api_key.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.api_key.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getApiKeyQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api_key.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getApiKeyQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostApiKeyMutationKey() {
  return ['api_key', '/api_key', 'POST'] as const
}

export function getPostApiKeyMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.api_key.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.api_key.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.api_key.post>[0]
      options?: Parameters<typeof client.api_key.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiKeyMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api_key.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiKey<
  TError = Exclude<Awaited<ReturnType<typeof client.api_key.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.api_key.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.api_key.post>[0]
          options?: Parameters<typeof client.api_key.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostApiKeyMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getApiKeyApiKeyIdQueryKey(
  params: Parameters<typeof client.api_key>[0],
  options?: Parameters<ReturnType<typeof client.api_key>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api_key', '/api_key/{api_key_id}', params, keyArgs] as const
}

export function getApiKeyApiKeyIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api_key>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.api_key>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.api_key>[0],
  options?: Parameters<ReturnType<typeof client.api_key>['get']>[0],
) {
  return queryOptions<
    Extract<Awaited<ReturnType<ReturnType<typeof client.api_key>['get']>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getApiKeyApiKeyIdQueryKey>
  >({
    queryKey: getApiKeyApiKeyIdQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .api_key(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useApiKeyApiKeyId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api_key>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.api_key>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.api_key>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api_key>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiKeyApiKeyIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api_key>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getApiKeyApiKeyIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseApiKeyApiKeyId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api_key>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.api_key>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.api_key>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api_key>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiKeyApiKeyIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api_key>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getApiKeyApiKeyIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPutApiKeyApiKeyIdMutationKey() {
  return ['api_key', '/api_key/{api_key_id}', 'PUT'] as const
}

export function getPutApiKeyApiKeyIdMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.api_key>['put']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.api_key>[0]) {
  return mutationOptions<
    Extract<Awaited<ReturnType<ReturnType<typeof client.api_key>['put']>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.api_key>['put']>[0]
      options?: Parameters<ReturnType<typeof client.api_key>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutApiKeyApiKeyIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api_key(params).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutApiKeyApiKeyId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.api_key>['put']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.api_key>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api_key>['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.api_key>['put']>[0]
          options?: Parameters<ReturnType<typeof client.api_key>['put']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutApiKeyApiKeyIdMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDeleteApiKeyApiKeyIdMutationKey() {
  return ['api_key', '/api_key/{api_key_id}', 'DELETE'] as const
}

export function getDeleteApiKeyApiKeyIdMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.api_key>['delete']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.api_key>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api_key>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.api_key>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.api_key>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteApiKeyApiKeyIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api_key(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteApiKeyApiKeyId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.api_key>['delete']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.api_key>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api_key>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.api_key>['delete']>[0]
          options?: Parameters<ReturnType<typeof client.api_key>['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteApiKeyApiKeyIdMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostAccountCreateMutationKey() {
  return ['account', '/account/create', 'POST'] as const
}

export function getPostAccountCreateMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.account.create.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.account.create.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.account.create.post>[0]
      options?: Parameters<typeof client.account.create.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAccountCreateMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.account.create.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostAccountCreate<
  TError = Exclude<Awaited<ReturnType<typeof client.account.create.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.account.create.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.account.create.post>[0]
          options?: Parameters<typeof client.account.create.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostAccountCreateMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getAccountQueryKey(options?: Parameters<typeof client.account.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['account', '/account', keyArgs] as const
}

export function getAccountQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.account.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.account.get>>['error'], null>,
>(options?: Parameters<typeof client.account.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.account.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getAccountQueryKey>
  >({
    queryKey: getAccountQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.account.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useAccount<
  TData = Extract<Awaited<ReturnType<typeof client.account.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.account.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.account.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getAccountQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.account.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getAccountQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseAccount<
  TData = Extract<Awaited<ReturnType<typeof client.account.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.account.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.account.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getAccountQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.account.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getAccountQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPutAccountMutationKey() {
  return ['account', '/account', 'PUT'] as const
}

export function getPutAccountMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.account.put>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.account.put>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.account.put>[0]
      options?: Parameters<typeof client.account.put>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutAccountMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.account.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutAccount<
  TError = Exclude<Awaited<ReturnType<typeof client.account.put>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.account.put>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.account.put>[0]
          options?: Parameters<typeof client.account.put>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutAccountMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getAccountSettingsQueryKey(
  options?: Parameters<typeof client.account.settings.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['account', '/account/settings', keyArgs] as const
}

export function getAccountSettingsQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.account.settings.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.account.settings.get>>['error'], null>,
>(options?: Parameters<typeof client.account.settings.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.account.settings.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getAccountSettingsQueryKey>
  >({
    queryKey: getAccountSettingsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.account.settings.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useAccountSettings<
  TData = Extract<Awaited<ReturnType<typeof client.account.settings.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.account.settings.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.account.settings.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getAccountSettingsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.account.settings.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getAccountSettingsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseAccountSettings<
  TData = Extract<Awaited<ReturnType<typeof client.account.settings.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.account.settings.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.account.settings.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getAccountSettingsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.account.settings.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getAccountSettingsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostAccountSettingsMutationKey() {
  return ['account', '/account/settings', 'POST'] as const
}

export function getPostAccountSettingsMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.account.settings.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.account.settings.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.account.settings.post>[0]
      options?: Parameters<typeof client.account.settings.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAccountSettingsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.account.settings.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostAccountSettings<
  TError = Exclude<Awaited<ReturnType<typeof client.account.settings.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.account.settings.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.account.settings.post>[0]
          options?: Parameters<typeof client.account.settings.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostAccountSettingsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostAccountVerifyMutationKey() {
  return ['account', '/account/verify', 'POST'] as const
}

export function getPostAccountVerifyMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.account.verify.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.account.verify.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.account.verify.post>[0]
      options?: Parameters<typeof client.account.verify.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAccountVerifyMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.account.verify.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostAccountVerify<
  TError = Exclude<Awaited<ReturnType<typeof client.account.verify.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.account.verify.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.account.verify.post>[0]
          options?: Parameters<typeof client.account.verify.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostAccountVerifyMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostApiAppMutationKey() {
  return ['api_app', '/api_app', 'POST'] as const
}

export function getPostApiAppMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.api_app.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.api_app.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.api_app.post>[0]
      options?: Parameters<typeof client.api_app.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiAppMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api_app.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiApp<
  TError = Exclude<Awaited<ReturnType<typeof client.api_app.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.api_app.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.api_app.post>[0]
          options?: Parameters<typeof client.api_app.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostApiAppMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getApiAppClientIdQueryKey(params: Parameters<typeof client.api_app>[0]) {
  return ['api_app', '/api_app/{client_id}', params] as const
}

export function getApiAppClientIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api_app>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.api_app>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.api_app>[0],
  options?: Parameters<ReturnType<typeof client.api_app>['get']>[0],
) {
  return queryOptions<
    Extract<Awaited<ReturnType<ReturnType<typeof client.api_app>['get']>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getApiAppClientIdQueryKey>
  >({
    queryKey: getApiAppClientIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .api_app(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useApiAppClientId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api_app>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.api_app>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.api_app>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api_app>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiAppClientIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api_app>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getApiAppClientIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseApiAppClientId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api_app>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.api_app>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.api_app>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api_app>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiAppClientIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api_app>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getApiAppClientIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPutApiAppClientIdMutationKey() {
  return ['api_app', '/api_app/{client_id}', 'PUT'] as const
}

export function getPutApiAppClientIdMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.api_app>['put']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.api_app>[0]) {
  return mutationOptions<
    Extract<Awaited<ReturnType<ReturnType<typeof client.api_app>['put']>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.api_app>['put']>[0]
      options?: Parameters<ReturnType<typeof client.api_app>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutApiAppClientIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api_app(params).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutApiAppClientId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.api_app>['put']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.api_app>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api_app>['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.api_app>['put']>[0]
          options?: Parameters<ReturnType<typeof client.api_app>['put']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutApiAppClientIdMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDeleteApiAppClientIdMutationKey() {
  return ['api_app', '/api_app/{client_id}', 'DELETE'] as const
}

export function getDeleteApiAppClientIdMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.api_app>['delete']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.api_app>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api_app>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.api_app>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.api_app>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteApiAppClientIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api_app(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteApiAppClientId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.api_app>['delete']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.api_app>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api_app>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.api_app>['delete']>[0]
          options?: Parameters<ReturnType<typeof client.api_app>['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteApiAppClientIdMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getApiAppListQueryKey(options?: Parameters<typeof client.api_app.list.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api_app', '/api_app/list', keyArgs] as const
}

export function getApiAppListQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.api_app.list.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api_app.list.get>>['error'], null>,
>(options?: Parameters<typeof client.api_app.list.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.api_app.list.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getApiAppListQueryKey>
  >({
    queryKey: getApiAppListQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api_app.list.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useApiAppList<
  TData = Extract<Awaited<ReturnType<typeof client.api_app.list.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api_app.list.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.api_app.list.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getApiAppListQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api_app.list.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getApiAppListQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseApiAppList<
  TData = Extract<Awaited<ReturnType<typeof client.api_app.list.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api_app.list.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.api_app.list.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getApiAppListQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api_app.list.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getApiAppListQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getBulkSendJobBulkSendJobIdQueryKey(
  params: Parameters<typeof client.bulk_send_job>[0],
  options?: Parameters<ReturnType<typeof client.bulk_send_job>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['bulk_send_job', '/bulk_send_job/{bulk_send_job_id}', params, keyArgs] as const
}

export function getBulkSendJobBulkSendJobIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.bulk_send_job>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.bulk_send_job>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.bulk_send_job>[0],
  options?: Parameters<ReturnType<typeof client.bulk_send_job>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.bulk_send_job>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getBulkSendJobBulkSendJobIdQueryKey>
  >({
    queryKey: getBulkSendJobBulkSendJobIdQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .bulk_send_job(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useBulkSendJobBulkSendJobId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.bulk_send_job>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.bulk_send_job>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.bulk_send_job>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.bulk_send_job>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getBulkSendJobBulkSendJobIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.bulk_send_job>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getBulkSendJobBulkSendJobIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseBulkSendJobBulkSendJobId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.bulk_send_job>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.bulk_send_job>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.bulk_send_job>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.bulk_send_job>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getBulkSendJobBulkSendJobIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.bulk_send_job>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getBulkSendJobBulkSendJobIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getBulkSendJobListQueryKey(
  options?: Parameters<typeof client.bulk_send_job.list.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['bulk_send_job', '/bulk_send_job/list', keyArgs] as const
}

export function getBulkSendJobListQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.bulk_send_job.list.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.bulk_send_job.list.get>>['error'], null>,
>(options?: Parameters<typeof client.bulk_send_job.list.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.bulk_send_job.list.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getBulkSendJobListQueryKey>
  >({
    queryKey: getBulkSendJobListQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.bulk_send_job.list.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useBulkSendJobList<
  TData = Extract<
    Awaited<ReturnType<typeof client.bulk_send_job.list.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.bulk_send_job.list.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.bulk_send_job.list.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getBulkSendJobListQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.bulk_send_job.list.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getBulkSendJobListQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseBulkSendJobList<
  TData = Extract<
    Awaited<ReturnType<typeof client.bulk_send_job.list.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.bulk_send_job.list.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.bulk_send_job.list.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getBulkSendJobListQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.bulk_send_job.list.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getBulkSendJobListQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostDocumentDetectFieldsMutationKey() {
  return ['document', '/document/detect_fields', 'POST'] as const
}

export function getPostDocumentDetectFieldsMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.document.detect_fields.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.document.detect_fields.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.document.detect_fields.post>[0]
      options?: Parameters<typeof client.document.detect_fields.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostDocumentDetectFieldsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.document.detect_fields.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostDocumentDetectFields<
  TError = Exclude<Awaited<ReturnType<typeof client.document.detect_fields.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.document.detect_fields.post>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<typeof client.document.detect_fields.post>[0]
          options?: Parameters<typeof client.document.detect_fields.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostDocumentDetectFieldsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostEmbeddedEditUrlTemplateIdMutationKey() {
  return ['embedded', '/embedded/edit_url/{template_id}', 'POST'] as const
}

export function getPostEmbeddedEditUrlTemplateIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.embedded.edit_url>['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.embedded.edit_url>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.embedded.edit_url>['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.embedded.edit_url>['post']>[0]
      options?: Parameters<ReturnType<typeof client.embedded.edit_url>['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostEmbeddedEditUrlTemplateIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.embedded.edit_url(params).post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostEmbeddedEditUrlTemplateId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.embedded.edit_url>['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.embedded.edit_url>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.embedded.edit_url>['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.embedded.edit_url>['post']>[0]
          options?: Parameters<ReturnType<typeof client.embedded.edit_url>['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostEmbeddedEditUrlTemplateIdMutationOptions<TError, TOnMutateResult>(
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

export function getEmbeddedSignUrlSignatureIdQueryKey(
  params: Parameters<typeof client.embedded.sign_url>[0],
) {
  return ['embedded', '/embedded/sign_url/{signature_id}', params] as const
}

export function getEmbeddedSignUrlSignatureIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.embedded.sign_url>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.embedded.sign_url>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.embedded.sign_url>[0],
  options?: Parameters<ReturnType<typeof client.embedded.sign_url>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.embedded.sign_url>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getEmbeddedSignUrlSignatureIdQueryKey>
  >({
    queryKey: getEmbeddedSignUrlSignatureIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.embedded
        .sign_url(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useEmbeddedSignUrlSignatureId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.embedded.sign_url>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.embedded.sign_url>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.embedded.sign_url>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.embedded.sign_url>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getEmbeddedSignUrlSignatureIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.embedded.sign_url>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getEmbeddedSignUrlSignatureIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseEmbeddedSignUrlSignatureId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.embedded.sign_url>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.embedded.sign_url>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.embedded.sign_url>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.embedded.sign_url>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getEmbeddedSignUrlSignatureIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.embedded.sign_url>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getEmbeddedSignUrlSignatureIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getFaxFaxIdQueryKey(params: Parameters<typeof client.fax>[0]) {
  return ['fax', '/fax/{fax_id}', params] as const
}

export function getFaxFaxIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.fax>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.fax>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.fax>[0],
  options?: Parameters<ReturnType<typeof client.fax>['get']>[0],
) {
  return queryOptions<
    Extract<Awaited<ReturnType<ReturnType<typeof client.fax>['get']>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getFaxFaxIdQueryKey>
  >({
    queryKey: getFaxFaxIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .fax(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useFaxFaxId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.fax>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.fax>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.fax>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<ReturnType<typeof client.fax>['get']>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getFaxFaxIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.fax>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getFaxFaxIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseFaxFaxId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.fax>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.fax>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.fax>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<ReturnType<typeof client.fax>['get']>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getFaxFaxIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.fax>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getFaxFaxIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getDeleteFaxFaxIdMutationKey() {
  return ['fax', '/fax/{fax_id}', 'DELETE'] as const
}

export function getDeleteFaxFaxIdMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.fax>['delete']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.fax>[0]) {
  return mutationOptions<
    Extract<Awaited<ReturnType<ReturnType<typeof client.fax>['delete']>>, { error: null }>['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.fax>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.fax>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteFaxFaxIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.fax(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteFaxFaxId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.fax>['delete']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.fax>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.fax>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.fax>['delete']>[0]
          options?: Parameters<ReturnType<typeof client.fax>['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteFaxFaxIdMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getFaxFilesFaxIdQueryKey(params: Parameters<typeof client.fax.files>[0]) {
  return ['fax', '/fax/files/{fax_id}', params] as const
}

export function getFaxFilesFaxIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.fax.files>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.fax.files>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.fax.files>[0],
  options?: Parameters<ReturnType<typeof client.fax.files>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.fax.files>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getFaxFilesFaxIdQueryKey>
  >({
    queryKey: getFaxFilesFaxIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.fax
        .files(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useFaxFilesFaxId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.fax.files>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.fax.files>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.fax.files>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.fax.files>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getFaxFilesFaxIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.fax.files>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getFaxFilesFaxIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseFaxFilesFaxId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.fax.files>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.fax.files>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.fax.files>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.fax.files>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getFaxFilesFaxIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.fax.files>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getFaxFilesFaxIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPutFaxLineAddUserMutationKey() {
  return ['fax_line', '/fax_line/add_user', 'PUT'] as const
}

export function getPutFaxLineAddUserMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.fax_line.add_user.put>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.fax_line.add_user.put>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.fax_line.add_user.put>[0]
      options?: Parameters<typeof client.fax_line.add_user.put>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutFaxLineAddUserMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.fax_line.add_user.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutFaxLineAddUser<
  TError = Exclude<Awaited<ReturnType<typeof client.fax_line.add_user.put>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.fax_line.add_user.put>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.fax_line.add_user.put>[0]
          options?: Parameters<typeof client.fax_line.add_user.put>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutFaxLineAddUserMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getFaxLineAreaCodesQueryKey(
  options: Parameters<typeof client.fax_line.area_codes.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['fax_line', '/fax_line/area_codes', keyArgs] as const
}

export function getFaxLineAreaCodesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.fax_line.area_codes.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.fax_line.area_codes.get>>['error'], null>,
>(options: Parameters<typeof client.fax_line.area_codes.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.fax_line.area_codes.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getFaxLineAreaCodesQueryKey>
  >({
    queryKey: getFaxLineAreaCodesQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.fax_line.area_codes.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useFaxLineAreaCodes<
  TData = Extract<
    Awaited<ReturnType<typeof client.fax_line.area_codes.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.fax_line.area_codes.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.fax_line.area_codes.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getFaxLineAreaCodesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.fax_line.area_codes.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getFaxLineAreaCodesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseFaxLineAreaCodes<
  TData = Extract<
    Awaited<ReturnType<typeof client.fax_line.area_codes.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.fax_line.area_codes.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.fax_line.area_codes.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getFaxLineAreaCodesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.fax_line.area_codes.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getFaxLineAreaCodesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostFaxLineCreateMutationKey() {
  return ['fax_line', '/fax_line/create', 'POST'] as const
}

export function getPostFaxLineCreateMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.fax_line.create.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.fax_line.create.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.fax_line.create.post>[0]
      options?: Parameters<typeof client.fax_line.create.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostFaxLineCreateMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.fax_line.create.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostFaxLineCreate<
  TError = Exclude<Awaited<ReturnType<typeof client.fax_line.create.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.fax_line.create.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.fax_line.create.post>[0]
          options?: Parameters<typeof client.fax_line.create.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostFaxLineCreateMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getFaxLineQueryKey(options: Parameters<typeof client.fax_line.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['fax_line', '/fax_line', keyArgs] as const
}

export function getFaxLineQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.fax_line.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.fax_line.get>>['error'], null>,
>(options: Parameters<typeof client.fax_line.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.fax_line.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getFaxLineQueryKey>
  >({
    queryKey: getFaxLineQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.fax_line.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useFaxLine<
  TData = Extract<Awaited<ReturnType<typeof client.fax_line.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.fax_line.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.fax_line.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getFaxLineQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.fax_line.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getFaxLineQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseFaxLine<
  TData = Extract<Awaited<ReturnType<typeof client.fax_line.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.fax_line.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.fax_line.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getFaxLineQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.fax_line.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getFaxLineQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getDeleteFaxLineMutationKey() {
  return ['fax_line', '/fax_line', 'DELETE'] as const
}

export function getDeleteFaxLineMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.fax_line.delete>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.fax_line.delete>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.fax_line.delete>[0]
      options?: Parameters<typeof client.fax_line.delete>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteFaxLineMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.fax_line.delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteFaxLine<
  TError = Exclude<Awaited<ReturnType<typeof client.fax_line.delete>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.fax_line.delete>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.fax_line.delete>[0]
          options?: Parameters<typeof client.fax_line.delete>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteFaxLineMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getFaxLineListQueryKey(options?: Parameters<typeof client.fax_line.list.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['fax_line', '/fax_line/list', keyArgs] as const
}

export function getFaxLineListQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.fax_line.list.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.fax_line.list.get>>['error'], null>,
>(options?: Parameters<typeof client.fax_line.list.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.fax_line.list.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getFaxLineListQueryKey>
  >({
    queryKey: getFaxLineListQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.fax_line.list.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useFaxLineList<
  TData = Extract<Awaited<ReturnType<typeof client.fax_line.list.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.fax_line.list.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.fax_line.list.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getFaxLineListQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.fax_line.list.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getFaxLineListQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseFaxLineList<
  TData = Extract<Awaited<ReturnType<typeof client.fax_line.list.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.fax_line.list.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.fax_line.list.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getFaxLineListQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.fax_line.list.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getFaxLineListQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPutFaxLineRemoveUserMutationKey() {
  return ['fax_line', '/fax_line/remove_user', 'PUT'] as const
}

export function getPutFaxLineRemoveUserMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.fax_line.remove_user.put>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.fax_line.remove_user.put>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.fax_line.remove_user.put>[0]
      options?: Parameters<typeof client.fax_line.remove_user.put>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutFaxLineRemoveUserMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.fax_line.remove_user.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutFaxLineRemoveUser<
  TError = Exclude<Awaited<ReturnType<typeof client.fax_line.remove_user.put>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.fax_line.remove_user.put>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<typeof client.fax_line.remove_user.put>[0]
          options?: Parameters<typeof client.fax_line.remove_user.put>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutFaxLineRemoveUserMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getFaxListQueryKey(options?: Parameters<typeof client.fax.list.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['fax', '/fax/list', keyArgs] as const
}

export function getFaxListQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.fax.list.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.fax.list.get>>['error'], null>,
>(options?: Parameters<typeof client.fax.list.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.fax.list.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getFaxListQueryKey>
  >({
    queryKey: getFaxListQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.fax.list.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useFaxList<
  TData = Extract<Awaited<ReturnType<typeof client.fax.list.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.fax.list.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.fax.list.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getFaxListQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.fax.list.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getFaxListQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseFaxList<
  TData = Extract<Awaited<ReturnType<typeof client.fax.list.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.fax.list.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.fax.list.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getFaxListQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.fax.list.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getFaxListQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostFaxSendMutationKey() {
  return ['fax', '/fax/send', 'POST'] as const
}

export function getPostFaxSendMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.fax.send.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.fax.send.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.fax.send.post>[0]
      options?: Parameters<typeof client.fax.send.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostFaxSendMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.fax.send.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostFaxSend<
  TError = Exclude<Awaited<ReturnType<typeof client.fax.send.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.fax.send.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.fax.send.post>[0]
          options?: Parameters<typeof client.fax.send.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostFaxSendMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostOauthTokenMutationKey() {
  return ['oauth', '/oauth/token', 'POST'] as const
}

export function getPostOauthTokenMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.oauth.token.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.oauth.token.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.oauth.token.post>[0]
      options?: Parameters<typeof client.oauth.token.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostOauthTokenMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.oauth.token.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostOauthToken<
  TError = Exclude<Awaited<ReturnType<typeof client.oauth.token.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.oauth.token.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.oauth.token.post>[0]
          options?: Parameters<typeof client.oauth.token.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostOauthTokenMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostOauthTokenRefreshMutationKey() {
  return ['oauth', '/oauth/token?refresh', 'POST'] as const
}

export function getPostOauthTokenRefreshMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.oauth)['token?refresh']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.oauth)['token?refresh']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client.oauth)['token?refresh']['post']>[0]
      options?: Parameters<(typeof client.oauth)['token?refresh']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostOauthTokenRefreshMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.oauth['token?refresh'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostOauthTokenRefresh<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.oauth)['token?refresh']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client.oauth)['token?refresh']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<(typeof client.oauth)['token?refresh']['post']>[0]
          options?: Parameters<(typeof client.oauth)['token?refresh']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostOauthTokenRefreshMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostReportCreateMutationKey() {
  return ['report', '/report/create', 'POST'] as const
}

export function getPostReportCreateMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.report.create.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.report.create.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.report.create.post>[0]
      options?: Parameters<typeof client.report.create.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostReportCreateMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.report.create.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostReportCreate<
  TError = Exclude<Awaited<ReturnType<typeof client.report.create.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.report.create.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.report.create.post>[0]
          options?: Parameters<typeof client.report.create.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostReportCreateMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostSignatureRequestBulkCreateEmbeddedWithTemplateMutationKey() {
  return [
    'signature_request',
    '/signature_request/bulk_create_embedded_with_template',
    'POST',
  ] as const
}

export function getPostSignatureRequestBulkCreateEmbeddedWithTemplateMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<typeof client.signature_request.bulk_create_embedded_with_template.post>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.signature_request.bulk_create_embedded_with_template.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.signature_request.bulk_create_embedded_with_template.post>[0]
      options?: Parameters<
        typeof client.signature_request.bulk_create_embedded_with_template.post
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostSignatureRequestBulkCreateEmbeddedWithTemplateMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } =
        await client.signature_request.bulk_create_embedded_with_template.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostSignatureRequestBulkCreateEmbeddedWithTemplate<
  TError = Exclude<
    Awaited<
      ReturnType<typeof client.signature_request.bulk_create_embedded_with_template.post>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<typeof client.signature_request.bulk_create_embedded_with_template.post>
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            typeof client.signature_request.bulk_create_embedded_with_template.post
          >[0]
          options?: Parameters<
            typeof client.signature_request.bulk_create_embedded_with_template.post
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
  const mutationDefaults = getPostSignatureRequestBulkCreateEmbeddedWithTemplateMutationOptions<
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

export function getPostSignatureRequestBulkSendWithTemplateMutationKey() {
  return ['signature_request', '/signature_request/bulk_send_with_template', 'POST'] as const
}

export function getPostSignatureRequestBulkSendWithTemplateMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.signature_request.bulk_send_with_template.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.signature_request.bulk_send_with_template.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.signature_request.bulk_send_with_template.post>[0]
      options?: Parameters<typeof client.signature_request.bulk_send_with_template.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostSignatureRequestBulkSendWithTemplateMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.signature_request.bulk_send_with_template.post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function usePostSignatureRequestBulkSendWithTemplate<
  TError = Exclude<
    Awaited<ReturnType<typeof client.signature_request.bulk_send_with_template.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.signature_request.bulk_send_with_template.post>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<typeof client.signature_request.bulk_send_with_template.post>[0]
          options?: Parameters<typeof client.signature_request.bulk_send_with_template.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostSignatureRequestBulkSendWithTemplateMutationOptions<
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

export function getPostSignatureRequestCancelSignatureRequestIdMutationKey() {
  return ['signature_request', '/signature_request/cancel/{signature_request_id}', 'POST'] as const
}

export function getPostSignatureRequestCancelSignatureRequestIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.signature_request.cancel>['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.signature_request.cancel>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.signature_request.cancel>['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.signature_request.cancel>['post']>[0]
      options?: Parameters<ReturnType<typeof client.signature_request.cancel>['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostSignatureRequestCancelSignatureRequestIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.signature_request.cancel(params).post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostSignatureRequestCancelSignatureRequestId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.signature_request.cancel>['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.signature_request.cancel>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.signature_request.cancel>['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.signature_request.cancel>['post']>[0]
          options?: Parameters<ReturnType<typeof client.signature_request.cancel>['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostSignatureRequestCancelSignatureRequestIdMutationOptions<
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

export function getPostSignatureRequestCreateEmbeddedMutationKey() {
  return ['signature_request', '/signature_request/create_embedded', 'POST'] as const
}

export function getPostSignatureRequestCreateEmbeddedMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.signature_request.create_embedded.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.signature_request.create_embedded.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.signature_request.create_embedded.post>[0]
      options?: Parameters<typeof client.signature_request.create_embedded.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostSignatureRequestCreateEmbeddedMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.signature_request.create_embedded.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostSignatureRequestCreateEmbedded<
  TError = Exclude<
    Awaited<ReturnType<typeof client.signature_request.create_embedded.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.signature_request.create_embedded.post>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<typeof client.signature_request.create_embedded.post>[0]
          options?: Parameters<typeof client.signature_request.create_embedded.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostSignatureRequestCreateEmbeddedMutationOptions<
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

export function getPostSignatureRequestCreateEmbeddedWithTemplateMutationKey() {
  return ['signature_request', '/signature_request/create_embedded_with_template', 'POST'] as const
}

export function getPostSignatureRequestCreateEmbeddedWithTemplateMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<typeof client.signature_request.create_embedded_with_template.post>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.signature_request.create_embedded_with_template.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.signature_request.create_embedded_with_template.post>[0]
      options?: Parameters<typeof client.signature_request.create_embedded_with_template.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostSignatureRequestCreateEmbeddedWithTemplateMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.signature_request.create_embedded_with_template.post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function usePostSignatureRequestCreateEmbeddedWithTemplate<
  TError = Exclude<
    Awaited<
      ReturnType<typeof client.signature_request.create_embedded_with_template.post>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.signature_request.create_embedded_with_template.post>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<typeof client.signature_request.create_embedded_with_template.post>[0]
          options?: Parameters<
            typeof client.signature_request.create_embedded_with_template.post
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
  const mutationDefaults = getPostSignatureRequestCreateEmbeddedWithTemplateMutationOptions<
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

export function getPutSignatureRequestEditSignatureRequestIdMutationKey() {
  return ['signature_request', '/signature_request/edit/{signature_request_id}', 'PUT'] as const
}

export function getPutSignatureRequestEditSignatureRequestIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.signature_request.edit>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.signature_request.edit>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.signature_request.edit>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.signature_request.edit>['put']>[0]
      options?: Parameters<ReturnType<typeof client.signature_request.edit>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutSignatureRequestEditSignatureRequestIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.signature_request.edit(params).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutSignatureRequestEditSignatureRequestId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.signature_request.edit>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.signature_request.edit>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.signature_request.edit>['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.signature_request.edit>['put']>[0]
          options?: Parameters<ReturnType<typeof client.signature_request.edit>['put']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutSignatureRequestEditSignatureRequestIdMutationOptions<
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

export function getPutSignatureRequestEditEmbeddedSignatureRequestIdMutationKey() {
  return [
    'signature_request',
    '/signature_request/edit_embedded/{signature_request_id}',
    'PUT',
  ] as const
}

export function getPutSignatureRequestEditEmbeddedSignatureRequestIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.signature_request.edit_embedded>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.signature_request.edit_embedded>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.signature_request.edit_embedded>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.signature_request.edit_embedded>['put']>[0]
      options?: Parameters<ReturnType<typeof client.signature_request.edit_embedded>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutSignatureRequestEditEmbeddedSignatureRequestIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.signature_request
        .edit_embedded(params)
        .put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutSignatureRequestEditEmbeddedSignatureRequestId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.signature_request.edit_embedded>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.signature_request.edit_embedded>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.signature_request.edit_embedded>['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.signature_request.edit_embedded>['put']>[0]
          options?: Parameters<ReturnType<typeof client.signature_request.edit_embedded>['put']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutSignatureRequestEditEmbeddedSignatureRequestIdMutationOptions<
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

export function getPutSignatureRequestEditEmbeddedWithTemplateSignatureRequestIdMutationKey() {
  return [
    'signature_request',
    '/signature_request/edit_embedded_with_template/{signature_request_id}',
    'PUT',
  ] as const
}

export function getPutSignatureRequestEditEmbeddedWithTemplateSignatureRequestIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.signature_request.edit_embedded_with_template>['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.signature_request.edit_embedded_with_template>[0]) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<typeof client.signature_request.edit_embedded_with_template>['put']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<typeof client.signature_request.edit_embedded_with_template>['put']
      >[0]
      options?: Parameters<
        ReturnType<typeof client.signature_request.edit_embedded_with_template>['put']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutSignatureRequestEditEmbeddedWithTemplateSignatureRequestIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.signature_request
        .edit_embedded_with_template(params)
        .put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutSignatureRequestEditEmbeddedWithTemplateSignatureRequestId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.signature_request.edit_embedded_with_template>['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.signature_request.edit_embedded_with_template>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<typeof client.signature_request.edit_embedded_with_template>['put']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<typeof client.signature_request.edit_embedded_with_template>['put']
          >[0]
          options?: Parameters<
            ReturnType<typeof client.signature_request.edit_embedded_with_template>['put']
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
  const mutationDefaults =
    getPutSignatureRequestEditEmbeddedWithTemplateSignatureRequestIdMutationOptions<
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

export function getPutSignatureRequestEditWithTemplateSignatureRequestIdMutationKey() {
  return [
    'signature_request',
    '/signature_request/edit_with_template/{signature_request_id}',
    'PUT',
  ] as const
}

export function getPutSignatureRequestEditWithTemplateSignatureRequestIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.signature_request.edit_with_template>['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.signature_request.edit_with_template>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.signature_request.edit_with_template>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.signature_request.edit_with_template>['put']>[0]
      options?: Parameters<ReturnType<typeof client.signature_request.edit_with_template>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutSignatureRequestEditWithTemplateSignatureRequestIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.signature_request
        .edit_with_template(params)
        .put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutSignatureRequestEditWithTemplateSignatureRequestId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.signature_request.edit_with_template>['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.signature_request.edit_with_template>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<typeof client.signature_request.edit_with_template>['put']>
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.signature_request.edit_with_template>['put']>[0]
          options?: Parameters<
            ReturnType<typeof client.signature_request.edit_with_template>['put']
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
  const mutationDefaults = getPutSignatureRequestEditWithTemplateSignatureRequestIdMutationOptions<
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

export function getSignatureRequestFilesSignatureRequestIdQueryKey(
  params: Parameters<typeof client.signature_request.files>[0],
  options?: Parameters<ReturnType<typeof client.signature_request.files>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'signature_request',
    '/signature_request/files/{signature_request_id}',
    params,
    keyArgs,
  ] as const
}

export function getSignatureRequestFilesSignatureRequestIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.signature_request.files>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.signature_request.files>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.signature_request.files>[0],
  options?: Parameters<ReturnType<typeof client.signature_request.files>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.signature_request.files>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getSignatureRequestFilesSignatureRequestIdQueryKey>
  >({
    queryKey: getSignatureRequestFilesSignatureRequestIdQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.signature_request
        .files(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useSignatureRequestFilesSignatureRequestId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.signature_request.files>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.signature_request.files>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.signature_request.files>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.signature_request.files>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getSignatureRequestFilesSignatureRequestIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.signature_request.files>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getSignatureRequestFilesSignatureRequestIdQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseSignatureRequestFilesSignatureRequestId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.signature_request.files>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.signature_request.files>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.signature_request.files>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.signature_request.files>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getSignatureRequestFilesSignatureRequestIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.signature_request.files>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getSignatureRequestFilesSignatureRequestIdQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getSignatureRequestFilesAsDataUriSignatureRequestIdQueryKey(
  params: Parameters<typeof client.signature_request.files_as_data_uri>[0],
) {
  return [
    'signature_request',
    '/signature_request/files_as_data_uri/{signature_request_id}',
    params,
  ] as const
}

export function getSignatureRequestFilesAsDataUriSignatureRequestIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.signature_request.files_as_data_uri>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.signature_request.files_as_data_uri>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.signature_request.files_as_data_uri>[0],
  options?: Parameters<ReturnType<typeof client.signature_request.files_as_data_uri>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.signature_request.files_as_data_uri>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getSignatureRequestFilesAsDataUriSignatureRequestIdQueryKey>
  >({
    queryKey: getSignatureRequestFilesAsDataUriSignatureRequestIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.signature_request
        .files_as_data_uri(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useSignatureRequestFilesAsDataUriSignatureRequestId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.signature_request.files_as_data_uri>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.signature_request.files_as_data_uri>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.signature_request.files_as_data_uri>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.signature_request.files_as_data_uri>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getSignatureRequestFilesAsDataUriSignatureRequestIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.signature_request.files_as_data_uri>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getSignatureRequestFilesAsDataUriSignatureRequestIdQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseSignatureRequestFilesAsDataUriSignatureRequestId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.signature_request.files_as_data_uri>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.signature_request.files_as_data_uri>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.signature_request.files_as_data_uri>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.signature_request.files_as_data_uri>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getSignatureRequestFilesAsDataUriSignatureRequestIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.signature_request.files_as_data_uri>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getSignatureRequestFilesAsDataUriSignatureRequestIdQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getSignatureRequestFilesAsFileUrlSignatureRequestIdQueryKey(
  params: Parameters<typeof client.signature_request.files_as_file_url>[0],
  options?: Parameters<ReturnType<typeof client.signature_request.files_as_file_url>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'signature_request',
    '/signature_request/files_as_file_url/{signature_request_id}',
    params,
    keyArgs,
  ] as const
}

export function getSignatureRequestFilesAsFileUrlSignatureRequestIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.signature_request.files_as_file_url>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.signature_request.files_as_file_url>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.signature_request.files_as_file_url>[0],
  options?: Parameters<ReturnType<typeof client.signature_request.files_as_file_url>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.signature_request.files_as_file_url>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getSignatureRequestFilesAsFileUrlSignatureRequestIdQueryKey>
  >({
    queryKey: getSignatureRequestFilesAsFileUrlSignatureRequestIdQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.signature_request
        .files_as_file_url(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useSignatureRequestFilesAsFileUrlSignatureRequestId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.signature_request.files_as_file_url>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.signature_request.files_as_file_url>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.signature_request.files_as_file_url>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.signature_request.files_as_file_url>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getSignatureRequestFilesAsFileUrlSignatureRequestIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.signature_request.files_as_file_url>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getSignatureRequestFilesAsFileUrlSignatureRequestIdQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseSignatureRequestFilesAsFileUrlSignatureRequestId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.signature_request.files_as_file_url>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.signature_request.files_as_file_url>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.signature_request.files_as_file_url>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.signature_request.files_as_file_url>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getSignatureRequestFilesAsFileUrlSignatureRequestIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.signature_request.files_as_file_url>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getSignatureRequestFilesAsFileUrlSignatureRequestIdQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getSignatureRequestSignatureRequestIdQueryKey(
  params: Parameters<typeof client.signature_request>[0],
) {
  return ['signature_request', '/signature_request/{signature_request_id}', params] as const
}

export function getSignatureRequestSignatureRequestIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.signature_request>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.signature_request>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.signature_request>[0],
  options?: Parameters<ReturnType<typeof client.signature_request>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.signature_request>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getSignatureRequestSignatureRequestIdQueryKey>
  >({
    queryKey: getSignatureRequestSignatureRequestIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .signature_request(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useSignatureRequestSignatureRequestId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.signature_request>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.signature_request>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.signature_request>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.signature_request>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getSignatureRequestSignatureRequestIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.signature_request>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getSignatureRequestSignatureRequestIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseSignatureRequestSignatureRequestId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.signature_request>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.signature_request>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.signature_request>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.signature_request>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getSignatureRequestSignatureRequestIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.signature_request>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getSignatureRequestSignatureRequestIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getSignatureRequestListQueryKey(
  options?: Parameters<typeof client.signature_request.list.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['signature_request', '/signature_request/list', keyArgs] as const
}

export function getSignatureRequestListQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.signature_request.list.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.signature_request.list.get>>['error'], null>,
>(options?: Parameters<typeof client.signature_request.list.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.signature_request.list.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getSignatureRequestListQueryKey>
  >({
    queryKey: getSignatureRequestListQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.signature_request.list.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useSignatureRequestList<
  TData = Extract<
    Awaited<ReturnType<typeof client.signature_request.list.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.signature_request.list.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.signature_request.list.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getSignatureRequestListQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.signature_request.list.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getSignatureRequestListQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseSignatureRequestList<
  TData = Extract<
    Awaited<ReturnType<typeof client.signature_request.list.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.signature_request.list.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.signature_request.list.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getSignatureRequestListQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.signature_request.list.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getSignatureRequestListQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostSignatureRequestReleaseHoldSignatureRequestIdMutationKey() {
  return [
    'signature_request',
    '/signature_request/release_hold/{signature_request_id}',
    'POST',
  ] as const
}

export function getPostSignatureRequestReleaseHoldSignatureRequestIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.signature_request.release_hold>['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.signature_request.release_hold>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.signature_request.release_hold>['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.signature_request.release_hold>['post']>[0]
      options?: Parameters<ReturnType<typeof client.signature_request.release_hold>['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostSignatureRequestReleaseHoldSignatureRequestIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.signature_request
        .release_hold(params)
        .post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostSignatureRequestReleaseHoldSignatureRequestId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.signature_request.release_hold>['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.signature_request.release_hold>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.signature_request.release_hold>['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.signature_request.release_hold>['post']>[0]
          options?: Parameters<ReturnType<typeof client.signature_request.release_hold>['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostSignatureRequestReleaseHoldSignatureRequestIdMutationOptions<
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

export function getPostSignatureRequestRemindSignatureRequestIdMutationKey() {
  return ['signature_request', '/signature_request/remind/{signature_request_id}', 'POST'] as const
}

export function getPostSignatureRequestRemindSignatureRequestIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.signature_request.remind>['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.signature_request.remind>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.signature_request.remind>['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.signature_request.remind>['post']>[0]
      options?: Parameters<ReturnType<typeof client.signature_request.remind>['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostSignatureRequestRemindSignatureRequestIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.signature_request.remind(params).post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostSignatureRequestRemindSignatureRequestId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.signature_request.remind>['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.signature_request.remind>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.signature_request.remind>['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.signature_request.remind>['post']>[0]
          options?: Parameters<ReturnType<typeof client.signature_request.remind>['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostSignatureRequestRemindSignatureRequestIdMutationOptions<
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

export function getPostSignatureRequestRemoveSignatureRequestIdMutationKey() {
  return ['signature_request', '/signature_request/remove/{signature_request_id}', 'POST'] as const
}

export function getPostSignatureRequestRemoveSignatureRequestIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.signature_request.remove>['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.signature_request.remove>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.signature_request.remove>['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.signature_request.remove>['post']>[0]
      options?: Parameters<ReturnType<typeof client.signature_request.remove>['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostSignatureRequestRemoveSignatureRequestIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.signature_request.remove(params).post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostSignatureRequestRemoveSignatureRequestId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.signature_request.remove>['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.signature_request.remove>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.signature_request.remove>['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.signature_request.remove>['post']>[0]
          options?: Parameters<ReturnType<typeof client.signature_request.remove>['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostSignatureRequestRemoveSignatureRequestIdMutationOptions<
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

export function getPostSignatureRequestSendMutationKey() {
  return ['signature_request', '/signature_request/send', 'POST'] as const
}

export function getPostSignatureRequestSendMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.signature_request.send.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.signature_request.send.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.signature_request.send.post>[0]
      options?: Parameters<typeof client.signature_request.send.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostSignatureRequestSendMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.signature_request.send.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostSignatureRequestSend<
  TError = Exclude<Awaited<ReturnType<typeof client.signature_request.send.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.signature_request.send.post>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<typeof client.signature_request.send.post>[0]
          options?: Parameters<typeof client.signature_request.send.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostSignatureRequestSendMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostSignatureRequestSendWithTemplateMutationKey() {
  return ['signature_request', '/signature_request/send_with_template', 'POST'] as const
}

export function getPostSignatureRequestSendWithTemplateMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.signature_request.send_with_template.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.signature_request.send_with_template.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.signature_request.send_with_template.post>[0]
      options?: Parameters<typeof client.signature_request.send_with_template.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostSignatureRequestSendWithTemplateMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.signature_request.send_with_template.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostSignatureRequestSendWithTemplate<
  TError = Exclude<
    Awaited<ReturnType<typeof client.signature_request.send_with_template.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.signature_request.send_with_template.post>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<typeof client.signature_request.send_with_template.post>[0]
          options?: Parameters<typeof client.signature_request.send_with_template.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostSignatureRequestSendWithTemplateMutationOptions<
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

export function getPostSignatureRequestUpdateSignatureRequestIdMutationKey() {
  return ['signature_request', '/signature_request/update/{signature_request_id}', 'POST'] as const
}

export function getPostSignatureRequestUpdateSignatureRequestIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.signature_request.update>['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.signature_request.update>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.signature_request.update>['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.signature_request.update>['post']>[0]
      options?: Parameters<ReturnType<typeof client.signature_request.update>['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostSignatureRequestUpdateSignatureRequestIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.signature_request.update(params).post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostSignatureRequestUpdateSignatureRequestId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.signature_request.update>['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.signature_request.update>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.signature_request.update>['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.signature_request.update>['post']>[0]
          options?: Parameters<ReturnType<typeof client.signature_request.update>['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostSignatureRequestUpdateSignatureRequestIdMutationOptions<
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

export function getPutTeamAddMemberMutationKey() {
  return ['team', '/team/add_member', 'PUT'] as const
}

export function getPutTeamAddMemberMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.team.add_member.put>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.team.add_member.put>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.team.add_member.put>[0]
      options?: Parameters<typeof client.team.add_member.put>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutTeamAddMemberMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.team.add_member.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutTeamAddMember<
  TError = Exclude<Awaited<ReturnType<typeof client.team.add_member.put>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.team.add_member.put>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.team.add_member.put>[0]
          options?: Parameters<typeof client.team.add_member.put>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutTeamAddMemberMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostTeamCreateMutationKey() {
  return ['team', '/team/create', 'POST'] as const
}

export function getPostTeamCreateMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.team.create.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.team.create.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.team.create.post>[0]
      options?: Parameters<typeof client.team.create.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostTeamCreateMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.team.create.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostTeamCreate<
  TError = Exclude<Awaited<ReturnType<typeof client.team.create.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.team.create.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.team.create.post>[0]
          options?: Parameters<typeof client.team.create.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostTeamCreateMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDeleteTeamDestroyMutationKey() {
  return ['team', '/team/destroy', 'DELETE'] as const
}

export function getDeleteTeamDestroyMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.team.destroy.delete>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.team.destroy.delete>>, { error: null }>['data'],
    TError,
    {
      body?: Parameters<typeof client.team.destroy.delete>[0]
      options?: Parameters<typeof client.team.destroy.delete>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteTeamDestroyMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.team.destroy.delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteTeamDestroy<
  TError = Exclude<Awaited<ReturnType<typeof client.team.destroy.delete>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.team.destroy.delete>>, { error: null }>['data'],
        TError,
        {
          body?: Parameters<typeof client.team.destroy.delete>[0]
          options?: Parameters<typeof client.team.destroy.delete>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteTeamDestroyMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getTeamQueryKey() {
  return ['team', '/team'] as const
}

export function getTeamQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.team.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.team.get>>['error'], null>,
>(options?: Parameters<typeof client.team.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.team.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getTeamQueryKey>
  >({
    queryKey: getTeamQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.team.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useTeam<
  TData = Extract<Awaited<ReturnType<typeof client.team.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.team.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.team.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getTeamQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.team.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getTeamQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseTeam<
  TData = Extract<Awaited<ReturnType<typeof client.team.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.team.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.team.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getTeamQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.team.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getTeamQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPutTeamMutationKey() {
  return ['team', '/team', 'PUT'] as const
}

export function getPutTeamMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.team.put>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.team.put>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.team.put>[0]
      options?: Parameters<typeof client.team.put>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutTeamMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.team.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutTeam<
  TError = Exclude<Awaited<ReturnType<typeof client.team.put>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.team.put>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.team.put>[0]
          options?: Parameters<typeof client.team.put>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutTeamMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getTeamInfoQueryKey(options?: Parameters<typeof client.team.info.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['team', '/team/info', keyArgs] as const
}

export function getTeamInfoQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.team.info.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.team.info.get>>['error'], null>,
>(options?: Parameters<typeof client.team.info.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.team.info.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getTeamInfoQueryKey>
  >({
    queryKey: getTeamInfoQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.team.info.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useTeamInfo<
  TData = Extract<Awaited<ReturnType<typeof client.team.info.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.team.info.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.team.info.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getTeamInfoQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.team.info.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getTeamInfoQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseTeamInfo<
  TData = Extract<Awaited<ReturnType<typeof client.team.info.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.team.info.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.team.info.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getTeamInfoQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.team.info.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getTeamInfoQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getTeamInvitesQueryKey(options?: Parameters<typeof client.team.invites.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['team', '/team/invites', keyArgs] as const
}

export function getTeamInvitesQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.team.invites.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.team.invites.get>>['error'], null>,
>(options?: Parameters<typeof client.team.invites.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.team.invites.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getTeamInvitesQueryKey>
  >({
    queryKey: getTeamInvitesQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.team.invites.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useTeamInvites<
  TData = Extract<Awaited<ReturnType<typeof client.team.invites.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.team.invites.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.team.invites.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getTeamInvitesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.team.invites.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getTeamInvitesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseTeamInvites<
  TData = Extract<Awaited<ReturnType<typeof client.team.invites.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.team.invites.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.team.invites.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getTeamInvitesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.team.invites.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getTeamInvitesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getTeamMembersTeamIdQueryKey(
  params: Parameters<typeof client.team.members>[0],
  options?: Parameters<ReturnType<typeof client.team.members>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['team', '/team/members/{team_id}', params, keyArgs] as const
}

export function getTeamMembersTeamIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.team.members>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.team.members>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.team.members>[0],
  options?: Parameters<ReturnType<typeof client.team.members>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.team.members>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getTeamMembersTeamIdQueryKey>
  >({
    queryKey: getTeamMembersTeamIdQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.team
        .members(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useTeamMembersTeamId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.team.members>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.team.members>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.team.members>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.team.members>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getTeamMembersTeamIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.team.members>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getTeamMembersTeamIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseTeamMembersTeamId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.team.members>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.team.members>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.team.members>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.team.members>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getTeamMembersTeamIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.team.members>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getTeamMembersTeamIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostTeamRemoveMemberMutationKey() {
  return ['team', '/team/remove_member', 'POST'] as const
}

export function getPostTeamRemoveMemberMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.team.remove_member.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.team.remove_member.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.team.remove_member.post>[0]
      options?: Parameters<typeof client.team.remove_member.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostTeamRemoveMemberMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.team.remove_member.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostTeamRemoveMember<
  TError = Exclude<Awaited<ReturnType<typeof client.team.remove_member.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.team.remove_member.post>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<typeof client.team.remove_member.post>[0]
          options?: Parameters<typeof client.team.remove_member.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostTeamRemoveMemberMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getTeamSettingsQueryKey(options?: Parameters<typeof client.team.settings.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['team', '/team/settings', keyArgs] as const
}

export function getTeamSettingsQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.team.settings.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.team.settings.get>>['error'], null>,
>(options?: Parameters<typeof client.team.settings.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.team.settings.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getTeamSettingsQueryKey>
  >({
    queryKey: getTeamSettingsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.team.settings.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useTeamSettings<
  TData = Extract<Awaited<ReturnType<typeof client.team.settings.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.team.settings.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.team.settings.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getTeamSettingsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.team.settings.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getTeamSettingsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseTeamSettings<
  TData = Extract<Awaited<ReturnType<typeof client.team.settings.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.team.settings.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.team.settings.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getTeamSettingsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.team.settings.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getTeamSettingsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostTeamSettingsMutationKey() {
  return ['team', '/team/settings', 'POST'] as const
}

export function getPostTeamSettingsMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.team.settings.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.team.settings.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.team.settings.post>[0]
      options?: Parameters<typeof client.team.settings.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostTeamSettingsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.team.settings.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostTeamSettings<
  TError = Exclude<Awaited<ReturnType<typeof client.team.settings.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.team.settings.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.team.settings.post>[0]
          options?: Parameters<typeof client.team.settings.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostTeamSettingsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getTeamSubTeamsTeamIdQueryKey(
  params: Parameters<typeof client.team.sub_teams>[0],
  options?: Parameters<ReturnType<typeof client.team.sub_teams>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['team', '/team/sub_teams/{team_id}', params, keyArgs] as const
}

export function getTeamSubTeamsTeamIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.team.sub_teams>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.team.sub_teams>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.team.sub_teams>[0],
  options?: Parameters<ReturnType<typeof client.team.sub_teams>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.team.sub_teams>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getTeamSubTeamsTeamIdQueryKey>
  >({
    queryKey: getTeamSubTeamsTeamIdQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.team
        .sub_teams(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useTeamSubTeamsTeamId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.team.sub_teams>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.team.sub_teams>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.team.sub_teams>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.team.sub_teams>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getTeamSubTeamsTeamIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.team.sub_teams>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getTeamSubTeamsTeamIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseTeamSubTeamsTeamId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.team.sub_teams>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.team.sub_teams>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.team.sub_teams>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.team.sub_teams>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getTeamSubTeamsTeamIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.team.sub_teams>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getTeamSubTeamsTeamIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostTemplateAddUserTemplateIdMutationKey() {
  return ['template', '/template/add_user/{template_id}', 'POST'] as const
}

export function getPostTemplateAddUserTemplateIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.template.add_user>['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.template.add_user>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.template.add_user>['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.template.add_user>['post']>[0]
      options?: Parameters<ReturnType<typeof client.template.add_user>['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostTemplateAddUserTemplateIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.template.add_user(params).post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostTemplateAddUserTemplateId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.template.add_user>['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.template.add_user>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.template.add_user>['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.template.add_user>['post']>[0]
          options?: Parameters<ReturnType<typeof client.template.add_user>['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostTemplateAddUserTemplateIdMutationOptions<TError, TOnMutateResult>(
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

export function getPostTemplateCreateMutationKey() {
  return ['template', '/template/create', 'POST'] as const
}

export function getPostTemplateCreateMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.template.create.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.template.create.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.template.create.post>[0]
      options?: Parameters<typeof client.template.create.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostTemplateCreateMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.template.create.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostTemplateCreate<
  TError = Exclude<Awaited<ReturnType<typeof client.template.create.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.template.create.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.template.create.post>[0]
          options?: Parameters<typeof client.template.create.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostTemplateCreateMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostTemplateCreateEmbeddedDraftMutationKey() {
  return ['template', '/template/create_embedded_draft', 'POST'] as const
}

export function getPostTemplateCreateEmbeddedDraftMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.template.create_embedded_draft.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.template.create_embedded_draft.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.template.create_embedded_draft.post>[0]
      options?: Parameters<typeof client.template.create_embedded_draft.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostTemplateCreateEmbeddedDraftMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.template.create_embedded_draft.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostTemplateCreateEmbeddedDraft<
  TError = Exclude<
    Awaited<ReturnType<typeof client.template.create_embedded_draft.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.template.create_embedded_draft.post>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<typeof client.template.create_embedded_draft.post>[0]
          options?: Parameters<typeof client.template.create_embedded_draft.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostTemplateCreateEmbeddedDraftMutationOptions<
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

export function getPostTemplateDeleteTemplateIdMutationKey() {
  return ['template', '/template/delete/{template_id}', 'POST'] as const
}

export function getPostTemplateDeleteTemplateIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.template.delete>['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.template.delete>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.template.delete>['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.template.delete>['post']>[0]
      options?: Parameters<ReturnType<typeof client.template.delete>['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostTemplateDeleteTemplateIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.template.delete(params).post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostTemplateDeleteTemplateId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.template.delete>['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.template.delete>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.template.delete>['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.template.delete>['post']>[0]
          options?: Parameters<ReturnType<typeof client.template.delete>['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostTemplateDeleteTemplateIdMutationOptions<TError, TOnMutateResult>(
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

export function getTemplateFilesTemplateIdQueryKey(
  params: Parameters<typeof client.template.files>[0],
  options?: Parameters<ReturnType<typeof client.template.files>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['template', '/template/files/{template_id}', params, keyArgs] as const
}

export function getTemplateFilesTemplateIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.template.files>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.template.files>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.template.files>[0],
  options?: Parameters<ReturnType<typeof client.template.files>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.template.files>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getTemplateFilesTemplateIdQueryKey>
  >({
    queryKey: getTemplateFilesTemplateIdQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.template
        .files(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useTemplateFilesTemplateId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.template.files>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.template.files>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.template.files>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.template.files>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getTemplateFilesTemplateIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.template.files>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getTemplateFilesTemplateIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseTemplateFilesTemplateId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.template.files>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.template.files>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.template.files>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.template.files>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getTemplateFilesTemplateIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.template.files>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getTemplateFilesTemplateIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getTemplateFilesAsDataUriTemplateIdQueryKey(
  params: Parameters<typeof client.template.files_as_data_uri>[0],
) {
  return ['template', '/template/files_as_data_uri/{template_id}', params] as const
}

export function getTemplateFilesAsDataUriTemplateIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.template.files_as_data_uri>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.template.files_as_data_uri>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.template.files_as_data_uri>[0],
  options?: Parameters<ReturnType<typeof client.template.files_as_data_uri>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.template.files_as_data_uri>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getTemplateFilesAsDataUriTemplateIdQueryKey>
  >({
    queryKey: getTemplateFilesAsDataUriTemplateIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.template
        .files_as_data_uri(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useTemplateFilesAsDataUriTemplateId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.template.files_as_data_uri>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.template.files_as_data_uri>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.template.files_as_data_uri>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.template.files_as_data_uri>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getTemplateFilesAsDataUriTemplateIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.template.files_as_data_uri>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getTemplateFilesAsDataUriTemplateIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseTemplateFilesAsDataUriTemplateId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.template.files_as_data_uri>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.template.files_as_data_uri>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.template.files_as_data_uri>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.template.files_as_data_uri>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getTemplateFilesAsDataUriTemplateIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.template.files_as_data_uri>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getTemplateFilesAsDataUriTemplateIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getTemplateFilesAsFileUrlTemplateIdQueryKey(
  params: Parameters<typeof client.template.files_as_file_url>[0],
  options?: Parameters<ReturnType<typeof client.template.files_as_file_url>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['template', '/template/files_as_file_url/{template_id}', params, keyArgs] as const
}

export function getTemplateFilesAsFileUrlTemplateIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.template.files_as_file_url>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.template.files_as_file_url>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.template.files_as_file_url>[0],
  options?: Parameters<ReturnType<typeof client.template.files_as_file_url>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.template.files_as_file_url>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getTemplateFilesAsFileUrlTemplateIdQueryKey>
  >({
    queryKey: getTemplateFilesAsFileUrlTemplateIdQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.template
        .files_as_file_url(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useTemplateFilesAsFileUrlTemplateId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.template.files_as_file_url>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.template.files_as_file_url>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.template.files_as_file_url>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.template.files_as_file_url>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getTemplateFilesAsFileUrlTemplateIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.template.files_as_file_url>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getTemplateFilesAsFileUrlTemplateIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseTemplateFilesAsFileUrlTemplateId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.template.files_as_file_url>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.template.files_as_file_url>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.template.files_as_file_url>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.template.files_as_file_url>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getTemplateFilesAsFileUrlTemplateIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.template.files_as_file_url>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getTemplateFilesAsFileUrlTemplateIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getTemplateTemplateIdQueryKey(params: Parameters<typeof client.template>[0]) {
  return ['template', '/template/{template_id}', params] as const
}

export function getTemplateTemplateIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.template>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.template>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.template>[0],
  options?: Parameters<ReturnType<typeof client.template>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.template>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getTemplateTemplateIdQueryKey>
  >({
    queryKey: getTemplateTemplateIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .template(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useTemplateTemplateId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.template>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.template>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.template>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.template>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getTemplateTemplateIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.template>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getTemplateTemplateIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseTemplateTemplateId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.template>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.template>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.template>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.template>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getTemplateTemplateIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.template>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getTemplateTemplateIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getTemplateListQueryKey(options?: Parameters<typeof client.template.list.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['template', '/template/list', keyArgs] as const
}

export function getTemplateListQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.template.list.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.template.list.get>>['error'], null>,
>(options?: Parameters<typeof client.template.list.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.template.list.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getTemplateListQueryKey>
  >({
    queryKey: getTemplateListQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.template.list.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useTemplateList<
  TData = Extract<Awaited<ReturnType<typeof client.template.list.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.template.list.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.template.list.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getTemplateListQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.template.list.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getTemplateListQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseTemplateList<
  TData = Extract<Awaited<ReturnType<typeof client.template.list.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.template.list.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.template.list.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getTemplateListQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.template.list.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getTemplateListQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostTemplateRemoveUserTemplateIdMutationKey() {
  return ['template', '/template/remove_user/{template_id}', 'POST'] as const
}

export function getPostTemplateRemoveUserTemplateIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.template.remove_user>['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.template.remove_user>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.template.remove_user>['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.template.remove_user>['post']>[0]
      options?: Parameters<ReturnType<typeof client.template.remove_user>['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostTemplateRemoveUserTemplateIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.template.remove_user(params).post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostTemplateRemoveUserTemplateId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.template.remove_user>['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.template.remove_user>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.template.remove_user>['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.template.remove_user>['post']>[0]
          options?: Parameters<ReturnType<typeof client.template.remove_user>['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostTemplateRemoveUserTemplateIdMutationOptions<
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

export function getPostTemplateUpdateFilesTemplateIdMutationKey() {
  return ['template', '/template/update_files/{template_id}', 'POST'] as const
}

export function getPostTemplateUpdateFilesTemplateIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.template.update_files>['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.template.update_files>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.template.update_files>['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.template.update_files>['post']>[0]
      options?: Parameters<ReturnType<typeof client.template.update_files>['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostTemplateUpdateFilesTemplateIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.template.update_files(params).post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostTemplateUpdateFilesTemplateId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.template.update_files>['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.template.update_files>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.template.update_files>['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.template.update_files>['post']>[0]
          options?: Parameters<ReturnType<typeof client.template.update_files>['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostTemplateUpdateFilesTemplateIdMutationOptions<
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

export function getPostUnclaimedDraftCreateMutationKey() {
  return ['unclaimed_draft', '/unclaimed_draft/create', 'POST'] as const
}

export function getPostUnclaimedDraftCreateMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.unclaimed_draft.create.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.unclaimed_draft.create.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.unclaimed_draft.create.post>[0]
      options?: Parameters<typeof client.unclaimed_draft.create.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostUnclaimedDraftCreateMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.unclaimed_draft.create.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostUnclaimedDraftCreate<
  TError = Exclude<Awaited<ReturnType<typeof client.unclaimed_draft.create.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.unclaimed_draft.create.post>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<typeof client.unclaimed_draft.create.post>[0]
          options?: Parameters<typeof client.unclaimed_draft.create.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostUnclaimedDraftCreateMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostUnclaimedDraftCreateEmbeddedMutationKey() {
  return ['unclaimed_draft', '/unclaimed_draft/create_embedded', 'POST'] as const
}

export function getPostUnclaimedDraftCreateEmbeddedMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.unclaimed_draft.create_embedded.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.unclaimed_draft.create_embedded.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.unclaimed_draft.create_embedded.post>[0]
      options?: Parameters<typeof client.unclaimed_draft.create_embedded.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostUnclaimedDraftCreateEmbeddedMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.unclaimed_draft.create_embedded.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostUnclaimedDraftCreateEmbedded<
  TError = Exclude<
    Awaited<ReturnType<typeof client.unclaimed_draft.create_embedded.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.unclaimed_draft.create_embedded.post>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<typeof client.unclaimed_draft.create_embedded.post>[0]
          options?: Parameters<typeof client.unclaimed_draft.create_embedded.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostUnclaimedDraftCreateEmbeddedMutationOptions<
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

export function getPostUnclaimedDraftCreateEmbeddedWithTemplateMutationKey() {
  return ['unclaimed_draft', '/unclaimed_draft/create_embedded_with_template', 'POST'] as const
}

export function getPostUnclaimedDraftCreateEmbeddedWithTemplateMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.unclaimed_draft.create_embedded_with_template.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.unclaimed_draft.create_embedded_with_template.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.unclaimed_draft.create_embedded_with_template.post>[0]
      options?: Parameters<typeof client.unclaimed_draft.create_embedded_with_template.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostUnclaimedDraftCreateEmbeddedWithTemplateMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.unclaimed_draft.create_embedded_with_template.post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function usePostUnclaimedDraftCreateEmbeddedWithTemplate<
  TError = Exclude<
    Awaited<ReturnType<typeof client.unclaimed_draft.create_embedded_with_template.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.unclaimed_draft.create_embedded_with_template.post>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<typeof client.unclaimed_draft.create_embedded_with_template.post>[0]
          options?: Parameters<typeof client.unclaimed_draft.create_embedded_with_template.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostUnclaimedDraftCreateEmbeddedWithTemplateMutationOptions<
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

export function getPostUnclaimedDraftEditAndResendSignatureRequestIdMutationKey() {
  return [
    'unclaimed_draft',
    '/unclaimed_draft/edit_and_resend/{signature_request_id}',
    'POST',
  ] as const
}

export function getPostUnclaimedDraftEditAndResendSignatureRequestIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.unclaimed_draft.edit_and_resend>['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.unclaimed_draft.edit_and_resend>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.unclaimed_draft.edit_and_resend>['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.unclaimed_draft.edit_and_resend>['post']>[0]
      options?: Parameters<ReturnType<typeof client.unclaimed_draft.edit_and_resend>['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostUnclaimedDraftEditAndResendSignatureRequestIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.unclaimed_draft
        .edit_and_resend(params)
        .post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostUnclaimedDraftEditAndResendSignatureRequestId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.unclaimed_draft.edit_and_resend>['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.unclaimed_draft.edit_and_resend>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.unclaimed_draft.edit_and_resend>['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.unclaimed_draft.edit_and_resend>['post']>[0]
          options?: Parameters<ReturnType<typeof client.unclaimed_draft.edit_and_resend>['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostUnclaimedDraftEditAndResendSignatureRequestIdMutationOptions<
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
